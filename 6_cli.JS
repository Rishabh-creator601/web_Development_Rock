const readline = require("readline");


const rl =  readline.createInterface({
    input :  process.stdin,
    output :  process.stdout 
})


const todos = []

const showMenu = () =>{

    console.log("1) show tasks ")
    console.log("2) Add tasks  ")
    console.log("3)  exit ")
    rl.question("choose input : ",handleInput)
}


const handleInput = (option) => {

    if(option ==  "1"){

        console.log("---Your tasks---")
        todos.forEach((task,index)=>{
           
            console.log(`${index+1})  ${task}`)
        })
        console.log("--------------")
        showMenu();

        
        
    }
    else if (option == "2" ){
        rl.question("Enter the todo : ",(task)=>{
            todos.push(task);
            console.log("task added !")
             showMenu();
        })

       
    }

    else if (option == "3"){
        console.log("good bye !")
        rl.close();
    }
}

showMenu();