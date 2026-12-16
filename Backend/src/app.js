import express from 'express';
import cookieParser from 'cookie-parser';
import AuthRouter from './routes/auth.routes.js';
import UploadRouter from './routes/documentRoutes.js';

const app=express();


app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",AuthRouter);
app.use("/api/uploading",UploadRouter);

export default app;