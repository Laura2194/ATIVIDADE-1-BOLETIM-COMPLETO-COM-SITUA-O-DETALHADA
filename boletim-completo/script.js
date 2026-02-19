function calcular(){

    let n1 = parseFloat(document.getElementById("nota1").value);
    let n2 = parseFloat(document.getElementById("nota2").value);
    let n3 = parseFloat(document.getElementById("nota3").value);
    let n4 = parseFloat(document.getElementById("nota4").value);

    let resultado = document.getElementById("resultado");

    //  Validação de dados
    if (
        isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4) ||
        n1 < 0 || n2 < 0 || n3 < 0 || n4 < 0 ||
        n1 > 10 || n2 > 10 || n3 > 10 || n4 > 10
    ){
        resultado.innerHTML = "Erro: Digite apenas notas entre 0 e 10.";
        resultado.className = "erro";
        return; // Interrompe a função
    }

    //  Operadores aritméticos
    let media = (n1 + n2 + n3 + n4) / 4;

    // Maior e menor nota (Desafio Extra)
    let maior = Math.max(n1, n2, n3, n4);
    let menor = Math.min(n1, n2, n3, n4);

    let situacao = "";

    //  Operadores relacionais + lógicos + else if
    if(media >= 9){
        situacao = "Excelente";
    }
    else if(media >= 7){
        situacao = "Aprovado";
    }
    else if(media >= 5){
        situacao = "Recuperação";
    }
    else{
        situacao = "Reprovado";
    }

    //  Mensagem personalizada se média for 10
    let mensagemExtra = "";
    if(media === 10){
        mensagemExtra = "<br>Parabéns! Média perfeita!";
    }

    resultado.innerHTML = `
        Média: ${media.toFixed(2)} <br>
        Situação: ${situacao} <br>
        Maior nota: ${maior} <br>
        Menor nota: ${menor}
        ${mensagemExtra}
    `;

    resultado.className = "sucesso";
}