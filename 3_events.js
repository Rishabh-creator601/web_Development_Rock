const EventEmitter =  require("events"); // event emitter is a class 
const emitter =  new EventEmitter();


// normal emitters 
emitter.on("greet",()=>{
    console.log("hello world !")
})

emitter.emit("greet")


// emitters with arguments 
emitter.on("Student", ({ name, age }) => {
  console.log(`Hi ${name}! your age is ${age}`);
});

emitter.emit("Student", { name: "Rishabh", age: 19 });


// emitters with arguments tuple format

emitter.on("Student2", (name, age ) => {
  console.log(`Hi ${name}! your age is ${age}`);
});

emitter.emit("Student2","Ankit", 20 );


