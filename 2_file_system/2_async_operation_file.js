const fs = require("fs")
const path = require("path")

const fileName =  "file.txt"
const dirname =  path.join(__dirname,"assets")
const join_path =  path.join(dirname,fileName);


//write file 
fs.writeFile(join_path,"hello world,updated","utf-8",(err)=>{
    if (err ) {
        console.log(err)
    }
    else {
        console.log("file saved !") 
    }
});


// read file 
fs.readFile(join_path,"utf-8",(err,data)=>{
    if (err){
        console.log(err)
    }
    else{
        console.log(data)
    }
})


//update file 

fs.appendFile(join_path,"\n added some data ","utf-8",(err)=>{
    if (err){
        console.log(err)
    }
    else{
        console.log("File has been updated ")
    }
})


//delete file 

fs.unlink(join_path,(err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log("File deleted !")
    }
})


