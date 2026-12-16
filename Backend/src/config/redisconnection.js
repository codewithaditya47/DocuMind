import dotenv from 'dotenv';

dotenv.config();
import { createClient } from "redis";

const redisClient=createClient({
    url:process.env.REDIS_URL
})

redisClient.on("error",(error)=>{
    console.log("Error: ",error)
})

export default redisClient;