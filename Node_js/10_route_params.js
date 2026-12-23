import express from "express";
import path from "path";
const PORT = 3000;
const app = express()

//enable type:module in  package.json

const static_path =  path.join(import.meta.dirname, "public")
app.use(express.static(static_path));

//Route params 

// single param
app.get("/profile/:username",(req,res)=>{

    console.log(req.params)
    res.send(`My username is ${req.params.username}`)
})


// multiple params 
app.get("/profile/:username/subject/:subject",(req,res)=>{

    console.log(req.params)
    res.send(`My username is ${req.params.username} and my subject is ${req.params.subject}`)
})


app.listen(PORT,()=>{
    console.log(`Listening at the port : ${PORT}`)
})