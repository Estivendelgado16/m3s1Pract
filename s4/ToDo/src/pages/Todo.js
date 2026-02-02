export function TodoPage() {

    setTimeout(() =>{
        btn = document.getElementById('addTodo')

        btn.addEventListener('submit', (e) => {

         const btn = document.getElementById('todoInput')


         
        })
    }
    )


  return `
    <form>
      <h1>Todo App</h1>
      <input id="todoInput" placeholder="Nueva tarea" />
      <button id="addTodo">Agregar</button>
      <ul id="todoList"></ul>
    </form>
  `
}
