let task = []; // Cambiamos a let por si luego necesitas filtrar o reasignar

const formulario = document.querySelector('form');
const taskInput = document.querySelector('#inputTask');
const taskContainer = document.querySelector('#taskContainer'); // El nuevo contenedor

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask();
});

function addTask() {
    if (taskInput.value.trim() !== "") {
        task.push({
            id: Date.now(), // Añadimos un ID único para cada tarea
            texto: taskInput.value,
            completada: false
        });
        
        taskInput.value = "";
        taskInput.focus();
        
        renderTasks(); // <--- Llamamos a la función de dibujo
        deleteTask();
    }
}

function renderTasks() {
    taskContainer.innerHTML = "";

    task.forEach((item) => {
        const taskCard = document.createElement('div');
        taskCard.classList.add('task-card');

        taskCard.innerHTML = `
            <div class="task-content">
                <input type="checkbox" id="task-${item.id}" ${item.completada ? 'checked' : ''}>
                <label for="task-${item.id}">${item.texto}</label>
            </div>
            <button class="btnDelete" data-id="${item.id}">Eliminar</button>
        `;

        taskContainer.appendChild(taskCard);

        // Agregamos el evento de eliminar a ESTE botón específico
        const btnDelete = taskCard.querySelector('.btnDelete');
        btnDelete.addEventListener('click', () => {
            deleteTask(item.id);
        });

        // Agregamos el evento para marcar como completada (opcional pero recomendado)
        const checkbox = taskCard.querySelector('input');
        checkbox.addEventListener('change', () => {
            item.completada = checkbox.checked;
            updateCounter();
        });
    });

    updateCounter();
}

function updateCounter() {
    const counter = document.querySelector('.pending-count');
    const pendientes = task.filter(t => !t.completada).length;
    counter.textContent = `${pendientes} tareas pendientes`;
}


function deleteTask(id) {
    // Filtramos el array: nos quedamos con todas las tareas MENOS la que tiene ese ID
    task = task.filter(item => item.id !== id);
    
    // Volvemos a dibujar la lista
    renderTasks();
}



