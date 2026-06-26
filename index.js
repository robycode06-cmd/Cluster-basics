import express from "express";

//handler
const app = express();
//routes
app.get('/',(req,res)=>{
    return res.json({message:`Hello from Express Server${process.pid}`});
})

//listen
app.listen(8000,()=>{console.log("Server is started a port",8000)});