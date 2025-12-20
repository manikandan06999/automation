import express from "express";
import { createBuildController } from "../controllers/build.controller.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.post("/", upload.single("logo"), createBuildController);

export default router;
