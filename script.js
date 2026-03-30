function calcularDesconto() {
    let valor=parseFloat (document.getElementById("valorservico").value);
    let desconto;

    if (valor <= 1000) {
        desconto = valor *0.05;
    }
    else if (valor <=5000) {
        desconto = valor *0.10;
    } else {
        desconto = valor * 0.15
    }

    let final = valor - desconto;

    document.getElementById("resultadodesconto").innerText = 
    "valor final: R$" + final.toFixed(2)
}

function calcularAumento(){
    let salario=parseFloat (document.getElementById("salarioatual").value);

    let aumento = salario*0.25;

    let salariofinal = salario+aumento;

    document.getElementById("resultadofinal").innerText =
    "Novo salário: R$" + salariofinal.toFixed(2)
}

function calcularAumento2(){
    let aumento=parseFloat (document.getElementById("aumento").value);
    let salario=parseFloat (document.getElementById("salarioatual2").value);

    let aumentoreal = salario*(aumento/100);

    let salariofinal = salario+aumentoreal;

    document.getElementById("resultadofinal2").innerText =
    "Novo salário: R$" + salariofinal.toFixed(2)
}

function calculargato(){
    let kgsaco=parseFloat (document.getElementById("kgsaco").value);
    let qtdgrama=parseFloat (document.getElementById("qtdgrama").value);

    let qtdprakg = ((qtdgrama/1000)*2)*5;

    let sobrou = kgsaco-qtdprakg;

    document.getElementById("resultadogato").innerText =
    "Em 5 dias vai sobrar: " + sobrou.toFixed(2) + "Kg no saco de ração"
}