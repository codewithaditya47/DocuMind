import app from "./src/app.js";
import redisClient from "./src/config/redisconnection.js";

import pool from "./src/config/db.js";

try{
    const result=await pool.query(`SELECT NOW()`);

    console.log("RESULT: ",result.rows);
    console.log("Database connected.");

    app.listen(3000,()=>{
        console.log("Server is listening on port 3000.");
    })

    await redisClient.connect();
    await redisClient.set("name","Aditya");
    const resultr=await redisClient.get("name");
    console.log(resultr);


    console.log("redis connected successfully.")
}catch(error){
    console.log("Error: ",error);

} 