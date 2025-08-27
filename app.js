/*let titulo = document.querySelector('h1');
titulo.innerHTML = 'Adivina el Numero Secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Ingresa un numero entre 1 y 10: '; */

let numeroSecreto = 0;
let numIntentos = 0;
let intentosMaximos = 3;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let juegoCompleto = false;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el numero secreto en ${numIntentos} ${numIntentos == 1 ? 'vez' : 'veces'}`);
        document.querySelector('#intentar').setAttribute('disabled', 'true');
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acerto
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El numero Secreto es Menor');
        } else {
            asignarTextoElemento('p', 'El numero Secreto es Mayor');
        }
        if (numIntentos === intentosMaximos) {
            asignarTextoElemento('p', `Has alacanzado el limite de intentos(${intentosMaximos}), Intenta Nuevamente...`);
            document.querySelector('#intentar').setAttribute('disabled', 'true');
            document.getElementById('reiniciar').removeAttribute('disabled'); //Activa el boton de reinicio del juego


        }
        numIntentos++;
        //console.log(numIntentos); Imprime el numero de intentos
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    /* 
    -- ESTO ES UNA OPCION: --
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
    */
    document.querySelector('#valorUsuario').value = ''; //De esta manera se reduce codigo
}

function generarNumeroSecreto() {
    //Nos devuelve un numero entero
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    //Si ya sortemaos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
        juegoCompleto = true;
        listaNumerosSorteados.length = 0;

    } else {
        //Si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function condicionesIniciales() {
    juegoCompleto = false;
    asignarTextoElemento('h1', 'Adivina el juego secreto!');
    asignarTextoElemento('p', `Ingresa un numero entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    //console.log(numeroSecreto);
    document.getElementById('intentar').removeAttribute('disabled');
    numIntentos = 1;



}

function reiniciarJuego() {
    //Limpiar la Caja
    limpiarCaja();
    //Reinciar lista de numeros secretos

    //Indicar mensaje de rango de numeros
    //Generear numero aleatorio
    //Inicializar el numero de intentos
    condicionesIniciales();
    //Deshabilitar el boton de nuevo Juego
    if (juegoCompleto != true) {
        document.querySelector('#reiniciar').setAttribute('disabled', 'true'); // Vuelve a desactivar el boton de reiniciar juego al iniciar uno nuevo.
    } else {
        asignarTextoElemento('p', 'Ya se usaron todos los numeros posibles');
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.querySelector('#intentar').setAttribute('disabled', 'true');



    }

}


condicionesIniciales();



