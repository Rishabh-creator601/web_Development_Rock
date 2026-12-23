const express =  require("express");
const dotenv=  require("dotenv")

dotenv.config();

const app = express();


const PORT  =  process.env.PORT ||  3000;
// RUN WITH node --watch 8_express.js
// $env:PORT=3000 ; node --watch 8_express.js
// node --env-file=.env --watch 8_express.js


app.get("/",(req,res)=>{
    return res.send("hello world");
})

app.listen(PORT,()=>{
    console.log(`port is listening at :  ${PORT}`)

})