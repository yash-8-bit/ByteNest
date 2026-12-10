import type { Request, Response } from "express";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import User from "../../models/User.ts";
import env from "../../config/env.ts";

const client = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export const verifyGoogleToken = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      return res.status(400).json({
        message: "Invalid Google Token",
      });
    }
    const { email, name, picture } = payload;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email, name, picture });
    }

    const appToken = jwt.sign(
      {
        userId: user.id,
      },
      env.JWT_SECRET,
      { expiresIn: "30d" },
    );

    res.cookie("__token__", appToken, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      secure: false,
      sameSite: "lax"
    });
    res.status(201).json({
      message: "Login successful",
      data: {
        name: user.name,
        email: user.email,
        picture: user.picture,
      }
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const removeToken = async (req: Request, res: Response) => {
  try {
    res.cookie("__token__", "", {
      httpOnly: true,
      maxAge: 1,
      secure: false,
      sameSite: "lax"
    });
    res.status(200).json({
      message: "Logout successful",
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};