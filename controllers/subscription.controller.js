import Subscription from "../models/subscription.model.js";
import { client } from "../config/upstash.js";
import { SERVER_URL } from "../config/env.js";

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });

    // console.log(
    //   "Trigger URL:",
    //   `${SERVER_URL}/api/v1/workflows/subscriptions/reminder`,
    // );

    await client.trigger({
      url: `${SERVER_URL}/api/v1/workflows/subscriptions/reminder`,
      headers: {
        "Content-Type": "application/json",
      },
      body: {
        subscriptionId: subscription._id,
      },
      retries: 0,
    });

    res.status(201).json({
      success: true,
      data: { subscription },
    });
  } catch (error) {
    next(error);
  }
};

export const getSubscriptionByUser = async (req, res, next) => {
  try {
    if (req.user.id !== req.params.id) {
      const error = new Error("You are not the owner of this account");
      error.status = 401;
      throw error;
    }

    const subscriptions = await Subscription.find({
      user: req.params.id,
    });

    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find();

    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    next(error);
  }
};
