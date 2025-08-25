import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
  name: {
    type: String,
  },
  description: {
    type: String,
  },
  price: {
    type: String,
  },
  quantity: {
    type: String,
  },
  image: {
    type: String,
  },
});

export const Product = mongoose.models.Products ?? mongoose.model("Products", productSchema);
