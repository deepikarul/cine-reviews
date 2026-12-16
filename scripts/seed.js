import { readFile } from "node:fs/promises";
import { MongoClient } from "mongodb";

const URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.MONGODB_DB || "CineReviews";
const reset = process.argv.includes("--reset");

const client = new MongoClient(URI, { serverSelectionTimeoutMS: 5000 });

try {
  const file = new URL("../data/reviews.json", import.meta.url);
  // Drop the numeric "id": MongoDB assigns its own _id.
  const seed = JSON.parse(await readFile(file, "utf8")).map((review) => {
    const { id, ...rest } = review; // eslint-disable-line no-unused-vars
    return rest;
  });

  const reviews = client.db(DB_NAME).collection("MovieReviews");
  const existing = await reviews.countDocuments();

  if (existing > 0 && !reset) {
    console.log(
      `MovieReviews already has ${existing} documents. Re-run with --reset to replace them.`,
    );
  } else {
    if (reset) await reviews.deleteMany({});
    const { insertedCount } = await reviews.insertMany(seed);
    console.log(
      `Inserted ${insertedCount} reviews into ${DB_NAME}.MovieReviews`,
    );
  }
} catch (err) {
  console.error("Seeding failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
