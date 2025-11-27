// import "express";
import "express-serve-static-core";
declare module "express-serve-static-core" {
  interface Request {
    user?: {
      id?: string;
      _id?: string;
      googleId?: string;
      name?: string;
      email?: string;
    };
  }
}
