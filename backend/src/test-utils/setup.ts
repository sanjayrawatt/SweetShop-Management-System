import mongoose from "mongoose";

const MONGODB_TEST_URI =
  process.env.MONGODB_TEST_URI || "mongodb://127.0.0.1:27017/sweetshop-test";

export const connectDB = async () => {
  mongoose.set("bufferCommands", false);

  await mongoose.connect(MONGODB_TEST_URI, {
    serverSelectionTimeoutMS: 5000,
  });
};

// ❌ DO NOT use this in afterEach across files
export const clearDB = async () => {
  if (mongoose.connection.readyState !== 1) return;

  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
};

// ✅ USE THIS IN afterEach
export const clearCollection = async (name: string) => {
  if (mongoose.connection.readyState !== 1) return;

  const collection = mongoose.connection.collections[name];
  if (collection) {
    await collection.deleteMany({});
  }
};

export const closeDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close(true);
  }
};
