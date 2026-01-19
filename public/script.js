// select dom elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// try to load saved todos from local storage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// saving todos to local storage

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}
// create a dom node for a todo object and append it to the list
function createTodoNode(todo, index) {
  const li = document.createElement('li');

  // checkbox to toggle completion
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener('change', () => {
    todo.completed = checkbox.checked;

    // visual feedback: strikethrough text when completed
    textSpan.style.textDecoration = todo.completed ? 'line-through' : "";
    saveTodos();
  })
  // text of the todo
  const textSpan = document.createElement('span');
  textSpan.textContent = todo.text;
  textSpan.style.margin = '0 10px';
  if (todo.completed) {
    textSpan.style.textDecoration = 'line-through';
  }
  // add double click event to edit text
  textSpan.addEventListener('dblclick', () => {
    const newText = prompt('Edit Your Task', todo.text);
    if (newText !== null) {
      todo.text = newText.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  })
  // delete todo button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  })
  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);
  return li;

}
// create a render function to display all todos
function render() {
  todoList.innerHTML = '';

  // recreate each item
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    todoList.appendChild(node);
  })
}
// add event listener to the add button
function addTodo() {
  const text = todoInput.value.trim();
  if (!text)
    return;
  // push new todo object to the array
  todos.push({ text, completed: false });
  todoInput.value = '';
  render();
  saveTodos();
}
// click to add todo
addBtn.addEventListener('click', addTodo);
// enter key to add todo
todoInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    addTodo();
  }
})
render();