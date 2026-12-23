
// describes about current file 
console.log(module)
console.log(process)


// using exports and modules 
const {add,mul}  =  require("./maths");

console.log(add(2,3))


// path module 
const path =  require("path");
console.log(__dirname)
console.log(__filename)

//os module 

const os = require("os");
console.log(os.platform())
console.log(os.userInfo())
console.log(os.homedir())