import type { Request, Response } from "express";
import mongoose from "mongoose";
import AssetShare from "../../../models/assetshare.ts";
import Asset from "../../../models/asset.ts";

const IsExpired = (date: Date) => {
    const targetDate = new Date(date);

    const isGone = targetDate.getTime() < Date.now();
    return isGone
}

export async function assetShareCreate(req: Request, res: Response) {
    const session = await mongoose.startSession();
    try {
        const id = req.params.id;
        const userId = req.user!.userId;
        const asset = await Asset.findOne({ _id: id, UserId: userId }, "_id");
        if (!asset) return res.status(404).json({ message: "Asset Not Found" });
        let assetShare;
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);

        await session.withTransaction(async () => {
            await AssetShare.deleteOne({
                assetId: id
            })
            assetShare = new AssetShare({
                token: crypto.randomUUID(),
                expiresIn: nextWeek,
                assetId: id
            });
            await assetShare.save();
            res.status(201).json({ data: assetShare });
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal Server Error" });
    }
    finally {
        await session.endSession();
    }
}

export async function assetShareDelete(req: Request, res: Response) {
    try {
        const id = req.params.id;
        await AssetShare.findByIdAndDelete(
            id
        )
        res.status(200).json({ message: "Deleted Success" });
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function assetShareGetByAssetID(req: Request, res: Response) {
    try {
        const id = req.params.id;
        const userId = req.user!.userId;
        const asset = await Asset.findOne({ _id: id, UserId: userId });
        if (!asset) return res.status(404).json({ message: "Asset Not Found" });
        const assetShare = await AssetShare.findOne({
            assetId: asset.id
        });
        if (!assetShare) return res.status(404).json({ message: "Asset Share Not Found" });
        res.status(200).json({ data: assetShare });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    }

}

export async function getAssetByToken(req: Request, res: Response) {
    try {
        const { token } = req.params as {
            token: string
        };
        const assetShare = await AssetShare.findOne({ token }, "-_id expiresIn")
            .populate({
                path: 'assetId',
                populate: { path: 'UserId', select: '-_id name url type extension' }
            })
        if (!assetShare?.assetId) return res.status(404).json({ message: "Asset Share Not Found by Token" });
        if (IsExpired(assetShare.expiresIn)) return res.status(400).json({ message: "Asset Share Link Expired" });
        res.status(200).json({ data: assetShare });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
}