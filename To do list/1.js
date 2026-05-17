let input=document.querySelector('#input');
let submit=document.querySelector('#addT');
let tasksDiv=document.querySelector('#tasks');

getDataFromLocalStorage()

//Empty Array to store the tasks:
let arrayOfTasks=[];

//check if there is tasks in local storage:
if(localStorage.getItem('tasks')){
    arrayOfTasks=JSON.parse(localStorage.getItem('tasks'));
}
//Add task:

submit.onclick=()=>{
    if(input.value !=="")
    {
        addTaskToArray(input.value); // Add task to array of tasks
        input.value=""; // Empty input field 
    }
}

//click on task element:
tasksDiv.addEventListener('click',(e)=>{
    if(e.target.classList.contains('del')){

          //remove task from local storage:
        deleteTaskWith(e.target.parentElement.getAttribute('data-id'));

        //remove element from page:
        e.target.parentElement.remove();

      
    }

})

function addTaskToArray(taskText)
{
    //task data:
    const task={
        id: Date.now(),
        title:taskText,
        completed:false,
    }

    //push task to array of tasks:
    arrayOfTasks.push(task);

    //add tasks to page:
    AddElementsToPageFrom(arrayOfTasks);

    //Add tasks To Local Storage

    addDataToLocalStorageFrom(arrayOfTasks);
}


function AddElementsToPageFrom(arrayOfTasks)
{
    //empty the tasks div
    tasksDiv.innerHTML="";

    //looping on array of tasks:
    arrayOfTasks.forEach(task => {
        //create main div:
        let div=document.createElement('div');
        div.className='task';

        //check if task is done:
        if(task.completed ===true)
        {
            div.className='task done';
        }
        div.setAttribute('data-id',task.id);
        div.appendChild(document.createTextNode(task.title));

        //creat Delete button:
        let span=document.createElement('span');
        span.className='del';
        span.appendChild(document.createTextNode('Delete'));

        //append button to main div:
        div.appendChild(span);
        
        //Add task div to tasks container:
        tasksDiv.appendChild(div);
    });
}

function addDataToLocalStorageFrom(arrayOfTasks)
{
    window.localStorage.setItem('tasks',JSON.stringify(arrayOfTasks));
}

function getDataFromLocalStorage()
{
    let data=window.localStorage.getItem('tasks');
    if(data)
    {
        let tasks=JSON.parse(data);
        AddElementsToPageFrom(tasks);
    }
}

function deleteTaskWith(taskId)
{
    for(let i=0;i<arrayOfTasks.length;i++)
    {
        console.log(`${arrayOfTasks[i].id} === ${taskId}`)
    }

    arrayOfTasks=arrayOfTasks.filter((task)=>task.id !=taskId);
    addDataToLocalStorageFrom(arrayOfTasks);
}