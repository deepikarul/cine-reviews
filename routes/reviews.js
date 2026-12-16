import express from "express";
import db from "../db/mongoDB.js";

const reviewsRouter = express.Router();

const FIELDS = ["movie_name", "genre", "release_year", "review"];

const pick = (body = {}) =>
  Object.fromEntries(
    FIELDS.filter((f) => typeof body[f] === "string" && body[f].trim()).map(
      (f) => [f, body[f].trim()],
    ),
  );

reviewsRouter.post("/reviews", async (req, res, next) => {
  try {
    const data = pick(req.body);
    const missing = FIELDS.filter((f) => !data[f]);
    if (missing.length) {
      return res
        .status(400)
        .json({ error: `Missing required fields: ${missing.join(", ")}` });
    }
    res.status(201).json(await db.createReview(data));
  } catch (err) {
    next(err);
  }
});

reviewsRouter.get("/reviews", async (req, res, next) => {
  try {
    res.json({ reviews: await db.getReviews() });
  } catch (err) {
    next(err);
  }
});

reviewsRouter.get("/reviews/:id", async (req, res, next) => {
  try {
    const review = await db.getReview(req.params.id);
    if (!review) return res.status(404).json({ error: "Review not found" });
    res.json(review);
  } catch (err) {
    next(err);
  }
});

reviewsRouter.put("/reviews/:id", async (req, res, next) => {
  try {
    const data = pick(req.body);
    if (!Object.keys(data).length) {
      return res.status(400).json({ error: "No valid fields to update" });
    }
    const updated = await db.updateReview(req.params.id, data);
    if (!updated) return res.status(404).json({ error: "Review not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

reviewsRouter.delete("/reviews/:id", async (req, res, next) => {
  try {
    const deleted = await db.deleteReview(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Review not found" });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default reviewsRouter;
