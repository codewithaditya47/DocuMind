import jwt from 'jsonwebtoken';

export async function IdentifyUser(req,res,next){

    const token=req.cookies.token;
    if(!token){
        return res.status(400).json({
            message:"Invalid or expired Credentials.",
            success:false
        })
    }
    let decoded=null;
    try{
        decoded= jwt.verify(token,process.env.JWT_SECRET);

    }catch(error){
        return res.status(401).json({
            message:"User not found.",
            success:false
        })
    }

    req.user=decoded;
    next();
}