const fs = require("fs")
const path = require("path")


//  ###   Normal fs module CRUD operation 
const fileName =  "file.txt"
const dirname =  path.join(__dirname,"assets")
const join_path =  path.join(dirname,fileName);


//write file 
const writeFile =  fs.writeFileSync(join_path,"hello world,updated","utf-8")
console.log(writeFile)

// read file 
const data =  fs.readFileSync(join_path,"utf-8")
console.log(data)

//update file 

const updatedfile =  fs.appendFileSync(join_path,"\n added some data ","utf-8")
console.log(updatedfile)

//delete file 

// const deleteFile =  fs.unlinkSync(join_path)
// console.log(deleteFile)


// rename  =>  renameSync



