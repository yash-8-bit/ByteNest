import mongoose, { Schema } from "mongoose";


const assetShareSchema = new mongoose.Schema({
    assetId: { type: Schema.Types.ObjectId, ref: 'assets', unique: true,required : true },
    token: { type: String, unique: true },
    expiresIn: {
        type: Date,
        required : true
    }
});

const AssetShare = mongoose.model("assetsShare", assetShareSchema);
export default AssetShare;
