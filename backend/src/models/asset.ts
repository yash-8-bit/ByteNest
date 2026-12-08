import mongoose, { Schema } from "mongoose";


const assetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  UserId: { type: Schema.Types.ObjectId, ref: 'users' },
  url: { type: String, required: true },
  publicid: { type: String, required: true },
  type: { type: String, required: true },
  extension: { type: String, required: false }
});

const Asset = mongoose.model("assets", assetSchema);
export default Asset;
