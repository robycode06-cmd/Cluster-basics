import express from "express";
import cluster from 'node:cluster';
import os from "os";

const totalCPUs = os.cpus().length;

if(cluster.isPrimary){
    for (let i = 0; i < totalCPUs; i++) {
        cluster.fork();
    }
}else{
    const app = express();
    app.get('/',(req,res)=>{
        return res.json({message:`Hello from Express Server${process.pid}`});
    })
    app.listen(8000,()=>{console.log("Server is started a port",8000)});
}