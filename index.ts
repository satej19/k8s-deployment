import express from "express";

const app = express();


app.get("/" , (req , res) =>{
    console.log("Hello From the Docker Pod");
    res.send("Hello From the Docker Pod");
})


app.get("/health" , (req , res) =>{
    console.log("Health check");
    res.send("Health check");
})


app.listen(3000 ,"0.0.0.0"  , ()=>{
    console.log("Server is running on port 3000");
})