const fs = require("fs")
const path = require("path")

const fileName =  "file.txt"
const dirname =  path.join(__dirname,"assets")
const join_path =  path.join(dirname,fileName);


// read the current dir 
fs.promises.readdir(__dirname)
.then((data)=> console.log(data))
.catch((err)=>console.log(err))


// write file 
fs.promises.writeFile(join_path,"Initial data ","utf-8")
.then(console.log("File created successfully !"))
.catch((err)=>console.log(err))



// write file 
fs.promises.readFile(join_path,"utf-8")
.then((data)=> console.log(data))
.catch((err)=>console.log(err))


// append file 
fs.promises.appendFile(join_path,"new data","utf-8")
.then(console.log("added successfully"))
.catch((err)=>console.log(err))


// append file 
fs.promises.unlink(join_path,"utf-8")
.then(console.log("File deleted  successfully"))
.catch((err)=>console.log(err))