import { operations } from "./components/operations.js";

const displayCurrent = document.getElementById('resultText');
const displayHistory = document.getElementById('historyText');
const buttons = document.querySelectorAll('button');

let valorActual = '';
let valorAnterior = '';
let operacionPendiente = null;

buttons.forEach(boton => {
    boton.addEventListener('click', () => {
        const numero = boton.classList.contains('btn-num');
        const operacion = boton.dataset.op;
        const accion = boton.dataset.action;

        if (numero) {
            agregarNumero(boton.innerText);
        }

        if (operacion) {
            prepararOperacion(operacion);
        }

        if (accion === 'equal') {
            calcular();
        }

        if (accion === 'clear') {
            limpiar();
        }

        if (accion === 'delete') {
            borrarUltimo();
        }
    });
});

function agregarNumero(num) {
    if (num === '.' && valorActual.includes('.')) return;
    valorActual += num;
    actualizarPantalla();
}

function actualizarPantalla() {
    displayCurrent.innerText = valorActual || '0';
}

function prepararOperacion(op) {
    if (valorActual === '') return;

    if (valorAnterior !== '') {
        calcular();
    }

    operacionPendiente = op;
    valorAnterior = valorActual;
    valorActual = '';
    displayHistory.innerText = `${valorAnterior} ${op}`;
}

function calcular() {
    if (!operacionPendiente || valorActual === '') return;

    const a = parseFloat(valorAnterior);
    const b = parseFloat(valorActual);

    const resultado = operations[operacionPendiente](a, b);

    displayHistory.innerText = `${a} ${operacionPendiente} ${b} =`;
    valorActual = resultado.toString();
    valorAnterior = '';
    operacionPendiente = null;
    actualizarPantalla();
}

function limpiar() {
    valorActual = '';
    valorAnterior = '';
    operacionPendiente = null;
    displayHistory.innerText = '0';
    actualizarPantalla();
}

function borrarUltimo() {
    valorActual = valorActual.slice(0, -1);
    actualizarPantalla();
}
