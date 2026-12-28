//require('dotenv').config({path: ',/env'});

import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);


import dotenv from 'dotenv';
import conncetDB from "./db/index.js";
const {app} = await import("./app.js");
dotenv.config({path: './.env'});

conncetDB()

.then(()=>{
    app.on("error", (error)=>{
        console.log("Error: ",error);
        throw error
    })
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server is running on port ${process.env.PORT || 8000}`);
    })
})

.catch((error)=>{
    console.log("Mongo db connection failed!",error);
})


/*
import express from "express";

(async ()=>{
    try{
       await mongoose.connect(`${process.env.MONGODB_URI}`);
       app.on("error", (error)=>{
        console.log("Error: ", error);
        throw error;
       })

       app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
       })

    } catch (error){
        console.log("Error: ",error);
        throw err
    }

})()
*/
