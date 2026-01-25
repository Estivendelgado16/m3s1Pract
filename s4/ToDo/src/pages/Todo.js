export function TodoPage() {

    setTimeout(() =>{
        document.getElementById('addTodo')
            .addEventListener('submit', (e) => {

        })
    }
    )


  return `
    <h1>Todo App</h1>
    <input id="todoInput" placeholder="Nueva tarea" />
    <button id="addTodo">Agregar</button>
    <ul id="todoList"></ul>
  `
}
