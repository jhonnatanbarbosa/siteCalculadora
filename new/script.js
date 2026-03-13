// ==========================================
// HISTORICO - array that lives outside the
// functions so it persists between calls
// ==========================================
let historico = [];


// ==========================================
// VALIDAR - helper function that checks if
// the inputs are filled before calculating
// ==========================================
function validar() {
    let n1 = document.getElementById('n1').value;
    let n2 = document.getElementById('n2').value;

    if (n1 === '' || n2 === '') {
        document.getElementById('resultado').textContent = "Preencha os dois campos!";
        return false; // something is wrong, stop here
    }
    return true; // all good, continue
}


// ==========================================
// ADICIONAR HISTORICO - helper function that
// adds a new entry to the history list
// ==========================================
function adicionarHistorico(expressao) {
    historico.push(expressao); // add new entry to the end

    if (historico.length > 5) {
        historico.shift(); // remove oldest entry if list is too long
    }

    // update the list on screen
    let lista = document.getElementById('historico');
    lista.innerHTML = ''; // clear what's there

    for (let i = 0; i < historico.length; i++) {
        let item = document.createElement('li');
        item.textContent = historico[i];
        lista.appendChild(item);
    }
}


// ==========================================
// LIMPAR - clears inputs and result
// ==========================================
function limpar() {
    document.getElementById('n1').value = '';
    document.getElementById('n2').value = '';
    document.getElementById('resultado').textContent = '_';
}


// ==========================================
// OPERATIONS
// ==========================================

function soma() {
    if (!validar()) return; // stop if inputs are invalid

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    let resultado = n1 + n2;

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico(n1 + ' + ' + n2 + ' = ' + resultado);
}

function sub() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    let resultado = n1 - n2;

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico(n1 + ' - ' + n2 + ' = ' + resultado);
}

function multi() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    let resultado = n1 * n2;

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico(n1 + ' x ' + n2 + ' = ' + resultado);
}

function div() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    if (n2 === 0) {
        document.getElementById('resultado').textContent = "Nao da pra dividir por zero";
        return; // stop here, don't add to history
    }

    let resultado = n1 / n2;

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico(n1 + ' / ' + n2 + ' = ' + resultado);
}

function pot() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    let resultado = Math.pow(n1, n2);

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico(n1 + ' ^ ' + n2 + ' = ' + resultado);
}

function raiz() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    let resultado = Math.pow(n1, 1 / n2);

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico('raiz ' + n2 + ' de ' + n1 + ' = ' + resultado);
}

function fato() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);

    let resultado = 1;
    for (let i = 1; i <= n1; i++) {
        resultado = resultado * i;
    }

    document.getElementById('resultado').textContent = resultado;
    adicionarHistorico(n1 + '! = ' + resultado);
}

function porc() {
    if (!validar()) return;

    let n1 = parseFloat(document.getElementById('n1').value);
    let n2 = parseFloat(document.getElementById('n2').value);

    let resultado = (n1 / n2) * 100;

    document.getElementById('resultado').textContent = resultado + '%';
    adicionarHistorico(n1 + ' de ' + n2 + ' = ' + resultado + '%');
}
