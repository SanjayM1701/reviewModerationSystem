import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productId: {
    type: String,
  },
  author: {
    type: String,
  },
  rating: {
    type: Number,
  },
  text: {
    type: String,
  },
  createdAt: {
    type: Date,
  },
  status: {
    type: String,
  },
  riskScore: {
    type: Number,
  },
  flags: {
    type: Array,
  },
  moderatorReason: {
    type: String,
  },
  rejectionReason: {
    type: String,
  }
});

const Product = mongoose.model("product", productSchema);

export default Product;
