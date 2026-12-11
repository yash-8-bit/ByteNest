import type { Request, Response } from "express";
import Asset from "../../models/asset.ts";
import cloudinary from "../../lib/cloudinary.ts";
// import env from "../../config/env.ts";

export async function uploadAsset(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const { name, extension = "" } = req.body;
    if (!name.trim())
      return res.status(400).json({ message: "Asset Name is Required" });
    const checkExist = await Asset.findOne(
      { name: name, UserId: userId },
      "_id",
    );
    if (checkExist)
      return res.status(400).json({ message: "This filename already exists" });
    if (!req.file) return res.status(400).json({ message: "asset is Required" });
    const uploadResult: any = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "byteNestassets", resource_type: "auto" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          },
        )
        .end(req.file!.buffer);
    });
    const asset = new Asset({
      UserId: userId,
      url: uploadResult.secure_url,
      name,
      publicid: uploadResult.public_id,
      type: uploadResult.resource_type,
      ...(extension ? { extension } : {})
    });
    await asset.save();
    res.status(201).json({ message: "asset Uploaded Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// export const generateCloudinarySignatureAction = (req: Request, res: Response) => {
//   try {
//     const paramsToSign = {
//       timestamp: Math.floor(new Date().getTime() / 1000),
//       folder: "byteNest",
//     };
//     const signature = cloudinary.utils.api_sign_request(
//       paramsToSign,
//       env.CLOUDINARY_API_SECRET,
//     );

//     res.status(201).json({
//       data: {
//         signature: signature,
//         apiKey: env.CLOUDINARY_API_KEY,
//         cloudName: env.CLOUDINARY_CLOUD_NAME,
//         timestamp: paramsToSign.timestamp,
//         folder: paramsToSign.folder,
//       }
//     });
//   }
//   catch (err: any) {
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };


export async function deleteAsset(req: Request, res: Response) {
  try {
    const id = req.params.id;
    const userId = req.user!.userId;
    const data = await Asset.findOne({ _id: id, UserId: userId });
    if (!data) return res.status(404).json({ message: "Asset Not Found" });
    await cloudinary.uploader.destroy(data.publicid, {
      resource_type: data.type,

    });
    await Asset.deleteOne({ _id: id, UserId: userId });
    res.status(200).json({ message: "asset Deleted Successfully" });
  } catch (_) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}
export async function getAssets(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const data = await Asset.find({ UserId: userId }, "_id name url type extension");
    res.status(200).json({ data });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
}

