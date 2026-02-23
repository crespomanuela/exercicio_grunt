document.addEventListener('DOMContentLoaded', function(){

    document.getElementById('btnConverter').addEventListener('click', function(){
    
        const valor = parseFloat(document.getElementById('valor').value);
    const unidade = document.getElementById('unidade').value;
    const resultadoSpan = document.querySelector('#resultado span');

    if (isNaN(valor)) {
        alert("Por favor, digite um número válido");
        return;
    }

    let oz = 0;
    if (unidade === 'g') {
        oz = valor * 0.035274;
    } else {
        oz = valor * 35.274;
    }

    resultadoSpan.innerText = oz.toFixed(2);

    });
});