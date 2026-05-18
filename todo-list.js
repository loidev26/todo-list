const todoList = JSON.parse(localStorage.getItem('todoList')) || [];

const dateInputElement = document.querySelector('.js-due-date-input');

dateInputElement.value = getTodayDate();

renderTodoList();

function saveToStorage() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
}

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

function renderTodoList() {

  let todoListHTML = '';

todoList.forEach((todoObject, index) =>{
    const { name, dueDate} = todoObject;
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button class= "delete-todo-button js-delete-todo-button" >
        <i class="fas fa-trash"></i>
      </button>
      `;
    todoListHTML += html;
  });

  document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-todo-button')
    .forEach((deleteButtom, index) => {
      deleteButtom.addEventListener('click', () => {
        todoList.splice(index, 1);
        saveToStorage();
        renderTodoList();
      });
    });
}

document.querySelector('.js-add-todo-button')
  .addEventListener('click', () => {
    addTodo();
  });

document.querySelector('.js-name-input')
  .addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      addTodo();
    }
  });

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');

  const name = inputElement.value;

  const dateInputElement = document.querySelector('.js-due-date-input');

  const dueDate = dateInputElement.value || getTodayDate();
  
  todoList.push({
    //name: name,
    //dueDate: dueDate,
    name,
    dueDate
  });

  saveToStorage();

  inputElement.value = '';

  renderTodoList();
}