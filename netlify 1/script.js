// Função para inserir um número ou operador no display
function insert(num) {
    var numero = document.getElementById("resultado").innerHTML;
    document.getElementById("resultado").innerHTML = numero + num;
}

// Função para limpar o display (botão C)
function clean() {
    document.getElementById('resultado').innerHTML = "";
}

// Função para apagar o último caractere (botão <)
function back() {
    var resultado = document.getElementById('resultado').innerHTML;
    document.getElementById('resultado').innerHTML = resultado.substring(0, resultado.length - 1);
}

// Função para calcular o resultado (botão =)
function calcular() {
    var resultado = document.getElementById('resultado').innerHTML;
    
    if (resultado) {
        document.getElementById('resultado').innerHTML = eval(resultado);
    }
}