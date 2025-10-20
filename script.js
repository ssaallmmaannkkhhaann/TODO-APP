// Select Dom Elements 
const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

// Try to load saved todos from localstorage (if any)
const saved = localStorage.getItem('todos');
const todos = saved? JSON.parse(saved) : [];

function saveTodos(){
    // sav current todo array to clocalstorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

//Create a dom node for Todo object and append it to the list
function createTodoNode(todo, index){
    const li = document.createElement('li');

    // check box to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", ()=>{

        // TODO:Visual feedback: strike-through when completed
        textSpan.style.textDecoration = todo.completed? 'line-through': "";
    saveTodos();
    })

    // Text of the todo
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if(todo.completed){
        textSpan.style.textDecoration = 'line-through';
    }
        //Add doble-click event listener to edit todo
        textSpan.addEventListener('dblclick', ()=>{
            const newText = prompt("Edit todo", todo.text);
            if(newText !== null){
                todo.text = newText.trim()
                textSpan.textContent = todo.text;
                saveTodos();
            }
        })

        // Delete Todo Button
        const delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.addEventListener('click', ()=>{
            todos.splice(index,1);
            render();
            saveTodos();
        })

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(delBtn);
        return li
    }


//Render the whole todo lis from the doto arry
function render(){
    list.innerHTML = '';

    // Render Eachitem
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node)
    });
        
    }

    function addTodo(){
        const text = input.value.trim();
        if(!text){
            return
        }

        // push a new todo object 
        todos.push({text, completed: false});
        input.value = '';
        render()
        saveTodos()
    }

    addBtn.addEventListener("click", addTodo);
    render();

