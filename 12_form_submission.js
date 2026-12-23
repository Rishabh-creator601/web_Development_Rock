import express from "express";
import path from "path";
const PORT = 3000;
const app = express()



/* 

req.params → URL path parameters (/profile/:username)
req.query → GET form data or URL query strings (/contact?username=alex)
req.body → POST form data (requires express.urlencoded({ extended: true }))


*/



const static_path =  path.join(import.meta.dirname, "public")
app.use(express.static(static_path, { index: false }));
app.use(express.urlencoded({ extended: true }));


// Serve form.html at http://localhost:3000/
// get method 
app.get("/", (req, res) => {
    res.sendFile(path.join(static_path, "form.html"));
});

// recieving end pe POST METHOD 
// form pe action is /contact and method is post
app.post("/contact", (req, res) => {
    console.log(req.body);
    res.send(`My username is ${req.body.username} and subject is ${req.body.subject}`);
});


//handling 404 page 
app.use((req,res)=>{
    return  res.status(404).send("  <h1>  Page not Found </h1> ");
    // .sendFile for 404 html file 
})




app.listen(PORT,()=>{
    console.log(`Listening at the port : ${PORT}`)
})