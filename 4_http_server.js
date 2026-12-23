const http =  require("http")
const PORT = 3000 ; 


/*

normal start : node filename 
nodemon start :  nodemon filename 
node restart start :  node --watch filename 


*/

// Behind the scenes, it is an event emitter. 

const server =  http.createServer((req,res)=>{
    if(req.url == "/"){

        // res.setHeader("Content-Type","text/html");
        res.write("<h1> Hello Rishabh this is the server,updation </h1>");
        res.end();
    }
}); 


server.listen(PORT,()=>{
    console.log(`Listening port at ${PORT}`)
})
