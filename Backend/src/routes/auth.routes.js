import express from 'express';
import { GetMe, login, register } from '../controllers/auth.controller';
import { IdentifyUser } from '../middlewares/auth.middleware';

const AuthRouter=express.Router();

AuthRouter.post("/register",register);
AuthRouter.post("/login",login);
AuthRouter.get("/get-me",IdentifyUser,GetMe);

export default AuthRouter;


