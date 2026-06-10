import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import {
  createSubscription,
  getSubscriptionByUser,
  getSubscriptions,
} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get("/", getSubscriptions);

subscriptionRouter.get("/:id", (req, res) => {
  res.send({ message: "GET subscription by ID" });
});

subscriptionRouter.post("/", authorize, createSubscription);

subscriptionRouter.put("/:id", (req, res) => {
  res.send({ message: "PUT subscription by ID" });
});

subscriptionRouter.delete("/:id", (req, res) => {
  res.send({ message: "DELETE subscription by ID" });
});

subscriptionRouter.get("/user/:id", authorize, getSubscriptionByUser);

subscriptionRouter.put("/:id/cancel", (req, res) => {
  res.send({ message: "PUT cancel subscription by ID" });
});

subscriptionRouter.get("/upcoming-renewals", (req, res) => {
  res.send({ message: "GET upcoming renewals" });
});

export default subscriptionRouter;
