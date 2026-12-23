const fs = require("fs/promises")
const path = require("path")

const fileName =  "file.txt"
const dirname =  path.join(__dirname,"assets")
const join_path =  path.join(dirname,fileName);



// write file 
const writeFile =  async() =>{
    try{
        await fs.writeFile(join_path,"Initial data","utf-8")
        console.log("file created successfully !")
    }
    catch(err){
        console.log(err)
    }
}


writeFile()


// read file 
const readFile =  async() =>{
    try{
        await fs.readFile(join_path,"utf-8")
    }
    catch(err){
        console.log("file not found!")
    }
}

readFile()


// update file 
const updateFile =  async() =>{
    try{
        await fs.appendFile(join_path,"new data added ","utf-8")
        console.log("file updated !")
    }
    catch(err){
        console.log(err)
    }
}

updateFile()


// delete file 
const deleteFile  =  async() =>{
    try{
        await fs.unlink(join_path,"utf-8")
    }
    catch(err){
        console.log(err)
    }
}

deleteFile()


