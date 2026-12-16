import UploadFile from "../controllers/uploadController.js";
import upload from "../middlewares/uploadmiddleware.js";

import express from 'express';

const UploadRouter=express.Router();

UploadRouter.post("/upload",upload.single("document"),UploadFile);
export default UploadRouter;