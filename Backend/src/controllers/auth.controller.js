import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import pool from '../config/db';


export async function register(req,res){

    const {username,email,password}=req.body;

    const isUserExists=await pool.query(`SELECT id FROM USERS WHERE email=$1 OR username=$2`,[email,username]);

    if(isUserExists.rows.length>0){
        return res.status(400).json({
            message:"User already exists.",
            success:false
        })
    }

    const hashedPassword=await bcrypt.hash(password,10);


    const results=await pool.query(`INSERT INTO USERS (username,email,password) VALUES ($1,$2,$3) returning id,email,username`,[username,email,hashedPassword]);
    const user=results.rows[0];
    const token=jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:"1d"});

    res.cookie("token",token);
    return res.status(201).json({
        message:"User created successfully.",
        success:true,
        user
             
    })
}

export async function login(req,res){

    const {email,password}=req.body;

    const isUserExists=await pool.query('SELECT * FROM USERS WHERE email=$1',[email]);

    if(isUserExists.rows.length===0){
        return res.status(400).json({
            message:"User not found.",
            success:false

        })
    }
    const user=isUserExists.rows[0];

    const checkPassword=await bcrypt.compare(password,user.password);

    if(!checkPassword){
        return res.status(400).json({
            message:"Invalid Credentials.",
            success:false
        })
    }

    const token=jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:"1d"});

    res.cookie("token",token);

     

    return res.status.json({
        message:"User fetched successfully.",
        success:true,
        user
    })
}

export async function GetMe(req,res){

    const id=req.user.id;

    const results=await pool.query(`SELECT * FROM USERS WHERE id=$1`,[id]);

    return res.status(200).json({
        message:"User found successfully.",
        success:true,
        user:results.rows[0]
    })
}


