let todo=[]
let req =prompt("Enter your request");
while(true){
    if(req == "quit") {
        console.log("quit app");
        break;
    }
    if(req == "list") {
        console.log("---------");
        for(let i =0;i<todo.length;i++){
            console.log(i, todo[i]);
        }
        console.log("---------");
    }else if(req == "add"){
        let task = prompt("Enter task");
        todo.push(task);
        console.log("Task Added");
    }
    else if(req =="delete"){
        let index = prompt("Enter task to delete");
        todo.splice(index, 1);
        console.log("Task Deleted");

    }
    req =prompt("Enter your request");
} 