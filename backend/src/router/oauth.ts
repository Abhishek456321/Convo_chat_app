import express, { Request, Response } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
const oauthRoute = express.Router();
oauthRoute.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

oauthRoute.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req: Request, res: Response) => {
    if (!req.user)
      return res
        .status(401)
        .json({ message: "User not found", success: false });

    const token = jwt.sign(
      { id: req.user._id },
      process.env.JWT_SECRET_KEY as string
    );

    res.redirect(
      `http://localhost:5173/users?token=${token}&id=${req.user._id}`
    );
  }
);
export default oauthRoute;
