/*Dry run of the code:
import file module in fs
make filepath as the path of the tasks.json file

When the code runs for the first time the try block fails as there is no tasks.json
the catch block returns an empty string so tasks = []
a new task is pushed into tasks. saveTask is called then
dataJson stores data converted to json, 
 fs.writeFileSync(filePath, dataJson);, creates a file tasks.json and stores dataJson in it*/

const fs = require('fs') //import the file system module from nodejs
const filePath = "./tasks.json";

const loadTask = () =>{//method to load the tasks
    try {
      //since files are being read synchrnously if a file is not present the
      //catch block can intercept the error

      //to load the file in the tasks.json
      //and to load it synchrnously

      //the value returned is stored in dataBuffer which will be of object type
      const dataBuffer = fs.readFileSync(filePath);//the bytes inside the memory of the computer read from the memory
      //convert to string(data json: different from regular)
      const dataJson = dataBuffer.toString();
      return JSON.parse(dataJson);
    } catch (error) {
        return []
    }

}

const saveTask = (tasks) =>{
    const dataJson =  JSON.stringify(tasks)
    fs.writeFileSync(filePath, dataJson);
}

const addTask = (task) =>{//to add the task you first have to load it in 
    //tasks.json and then add it from that file
    const tasks =  loadTask();
    tasks.push({ task });
    saveTask(tasks);
    console.log("Task added successfully");
}

const listTasks = () =>{
    const tasks = loadTask();
    tasks.forEach((task, index) => {
        console.log(`${index + 1} - ${task.task}`);
    });
}

const removeTasks = (index) =>{
    let tasks = loadTask();//updated array
    //take the item inside the tasks array and the item's index check if it matches the index given
    //by the user
    tasks = tasks.filter((item, i)=>{
        return i !== index-1;
    })
    saveTask(tasks); //store updated tasks to tasks.json
    
    
}

const command = process.argv[2] //this grabs the second value types into 
//the terminal "node todo.js add "buy milk" so add will be grabbed
const argument = process.argv[3]//grabs buy milk

if(command === 'add'){
    addTask(argument)
}
else if(command === 'list'){
    listTasks();
}else if(command === 'remove'){
    removeTasks(parseInt(argument)); //user will give index 
}else{
    console.log('Command not found');
}