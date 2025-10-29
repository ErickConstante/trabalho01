var num = +prompt("Digite um número para ver o fatorial dele");

function fatorial(numero) {
    var resultado = 1;

    for (var i = numero; i > 1; i--) {
        resultado *= i;
    }

    return resultado;
}

document.write("O fatorial de " + num + " é " + fatorial(num));
