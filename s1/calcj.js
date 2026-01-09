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
    }
}

function renderTasks() {
    // 1. Limpiamos lo que había antes para no duplicar
    taskContainer.innerHTML = "";

    // 2. Recorremos el array y creamos el HTML para cada tarea
    task.forEach((item) => {
        const taskCard = document.createElement('div');
        taskCard.classList.add('task-card');

        // Usamos template strings para inyectar la estructura de tu diseño
        taskCard.innerHTML = `
            <div class="task-content">
                <input type="checkbox" id="task-${item.id}" ${item.completada ? 'checked' : ''}>
                <label for="task-${item.id}">${item.texto}</label>
            </div>
            <span class="status-dot"></span>
        `;

        // 3. Lo metemos en el contenedor
        taskContainer.appendChild(taskCard);
    });

    // Actualizamos el contador de tareas pendientes (opcional)
    updateCounter();
}

function updateCounter() {
    const counter = document.querySelector('.pending-count');
    const pendientes = task.filter(t => !t.completada).length;
    counter.textContent = `${pendientes} tareas pendientes`;
}