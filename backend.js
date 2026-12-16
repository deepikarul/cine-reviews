import express from "express";
import reviewsRouter from "./routes/reviews.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(express.static("frontend"));

app.use("/api", reviewsRouter);

// Central error handler (e.g. database unreachable)
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
