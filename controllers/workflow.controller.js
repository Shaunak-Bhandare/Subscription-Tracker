import dayjs from "dayjs";
import Subscription from "../models/subscription.model.js";
import { serve } from "@upstash/workflow/express";

const REMINDERS = [7, 5, 2, 1];

export const sendReminders = serve(async (context) => {
  const { subscriptionId } = context.requestPayload;
  const subscription = await fetchSubscription(context, subscriptionId);

  if (!subscription || subscription.status !== "active") {
    console.log(`Subscription with ID ${subscriptionId} not found.`);
    return;
  }

  // const renewalDate = new Date(subscription.renewalDate);
  const renewalDate = dayjs(subscription.renewalDate);

  if (renewalDate.isBefore(dayjs())) {
    console.log(
      `Renewal date for subscription ${subscription._id} has passed. Sending reminder to ${subscription.user.email}.`,
    );
    return;
  }

  for (const daysBefore of REMINDERS) {
    const reminderDate = dayjs(renewalDate).subtract(daysBefore, "day");
    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(
        context,
        `reminder-${subscription._id}-${daysBefore}-days`,
        reminderDate,
      );
      await triggerReminder(
        context,
        `reminder-${subscription._id}-${daysBefore}-days`,
      );
    }
  }
});

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run("get subscription", async () => {
    return await Subscription.findById(subscriptionId).populate(
      "user",
      "name email",
    );
  });
};

const sleepUntilReminder = async (context, label, date) => {
  await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label) => {
  return await context.run(label, () => {
    console.log(`Triggering reminder: ${label}`);
  });
};
