import express from 'express';
import UploadRouter from './routes/documentRoutes.js';

const app=express();


app.use(express.json());

app.use("/api/uploading",UploadRouter);

export default app;