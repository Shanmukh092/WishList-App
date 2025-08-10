// import DeleteIcon from '@mui/icons-material/Delete';

let input = document.querySelector("#input")
let btn = document.querySelector(".btn")

let todoContainer = document.querySelector(".wishListContainer")


let localData = JSON.parse(localStorage.getItem("todo"))

let todoList = localData || []

let lst = []

let uuid = 0;

if(todoList.length>0)   renderTodoList(todoList)

function generateUUID(){ //uuid-universally unique identifier..
    return crypto.randomUUID()
}

btn.addEventListener("click",(event)=>{
    if(lst.includes(String(input.value))){
        event.preventDefault() 
        alert("Wish Alredy exist")
    }
    else{
        event.preventDefault();//prevents the default action of button to do submit which means it does not submit form
        todoList.push({id:generateUUID(),todo:input.value,isClicked:false});
        lst.push(input.value);
        renderTodoList(todoList);
    }
    localStorage.setItem("todo",JSON.stringify(todoList))
    input.value = "";
})

function renderTodoList(todoList){
    todoContainer.innerHTML = todoList.map(key=>`<div class="items mt-3">
        <div class="row gx-4">
            <div class="col">
                <input id="${key.id}" type="checkbox" class="cbox" ${key.isClicked?"checked":"" } data-key=${key.id}/>
            </div>
            <div class="col">
                <label for="${key.id}" data-key=${key.id}" class="item text-white fw-bold ml-3 mr-3 fontStyle ${key.isClicked?"myTodoContainer":""}">${key.todo}</lable>
            </div>
            <div class="col">
                <button class="btn btn-outline-danger" data-isCompleted=${false} data-key="${key.id}"><i class="fas fa-trash"></i></button>
            </div>
        </div>
        </div>`).join("")
}

todoContainer.addEventListener("click",(event)=>{
    let key = event.target.dataset.key;
    let delKey = event.target.tagName;
    if(key){
        todoList = todoList.map(todo=>todo.id===key.substring(0,key.length-1)?{...todo,isClicked:!todo.isClicked}:todo);
        if(delKey==="BUTTON"){
            todoList = todoList.filter(item=>item.id!=key);
        }
        localStorage.setItem("todo",JSON.stringify(todoList))
        renderTodoList(todoList);
    }
    console.log(todoList)
})
