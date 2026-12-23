import express from "express";
import path from "path";
const PORT = 3000;
const app = express()

//enable type:module in  package.json

const static_path =  path.join(import.meta.dirname, "public")
app.use(express.static(static_path));


app.listen(PORT,()=>{
    console.log(`Listening at the port : ${PORT}`)
})