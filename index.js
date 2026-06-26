import express from "express";

//handler
const app = express();

//listen
app.listen(8000,()=>{console.log("Server is started a port",8000)});