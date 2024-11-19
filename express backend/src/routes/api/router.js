
import express from "express";
import { userRouter } from "./user-router.js";
import { movieRouter } from "./movie-router.js";
import { recommendationRouter } from "./recommendation-router.js";

export const routerAPI = express.Router();

// Mount the routers.
routerAPI.use("/users", userRouter);

routerAPI.use("/movies", movieRouter);

routerAPI.use("/recommendations", recommendationRouter);

// Catch 404 (ALWAYS keep this as the last route).
routerAPI.use("*", (req, res, next) => next(createError(404)));
