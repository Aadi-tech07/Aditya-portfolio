import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, trim: true },
  title: { type: String, required: true, trim: true },
  excerpt: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  tags: { type: [String], default: [] },
  readTime: { type: String, default: "5 min" },
  date: { type: String, default: "Nov 2026" },
  coverGradient: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Post", postSchema);
