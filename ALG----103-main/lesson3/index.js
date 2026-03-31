const express = require("express")
require("dotenv").config()

const app = express()
app.get("/", (req,res) =>{})
app.post("/products", (req, res)=>{})

app.listen(process.env.PORT||3000,()=>{
    console.log(`server ishga tushdi ${process.env.PORT||3000}`);
    
})