import mongoose from "mongoose";

export async function dbConnect() {
  try {
    let conn = await mongoose.connect(
      String(process.env.NEXT_PUBLIC_MONGO_DB_CONNECTION_STRING)
    );
    return conn;
  } catch (e) {
    throw new Error(e);
  }
}
