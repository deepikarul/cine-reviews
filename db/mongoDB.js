import { MongoClient, ObjectId } from "mongodb";

function mongoDB() {
  const me = {};
  const URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
  const DB_NAME = process.env.MONGODB_DB || "CineReviews";

  const client = new MongoClient(URI, { serverSelectionTimeoutMS: 5000 });
  const db = client.db(DB_NAME);
  const reviews = db.collection("MovieReviews");

  const toId = (id) => (ObjectId.isValid(id) ? new ObjectId(id) : null);

  // CREATE
  me.createReview = async (review) => {
    const result = await reviews.insertOne(review);
    return { _id: result.insertedId, ...review };
  };

  // READ (all, with optional filter)
  me.getReviews = async (query = {}) => {
    return reviews.find(query).toArray();
  };

  // READ (one)
  me.getReview = async (id) => {
    const _id = toId(id);
    return _id ? reviews.findOne({ _id }) : null;
  };

  // UPDATE
  me.updateReview = async (id, fields) => {
    const _id = toId(id);
    if (!_id) return null;
    return reviews.findOneAndUpdate(
      { _id },
      { $set: fields },
      { returnDocument: "after" },
    );
  };

  // DELETE
  me.deleteReview = async (id) => {
    const _id = toId(id);
    if (!_id) return false;
    const result = await reviews.deleteOne({ _id });
    return result.deletedCount === 1;
  };

  me.close = () => client.close();

  return me;
}

export default mongoDB();
