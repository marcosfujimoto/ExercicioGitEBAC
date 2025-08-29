function calculadora (){
    let peso = parseFloat(document.getElementById("peso").value) ;
    let altura = parseFloat (document.getElementById("altura").value);
    let imc = peso / (altura*altura)

    document.getElementById("resultadoImc").textContent = "Seu IMC é de: " + imc.toFixed(2)
}

function limparCampos () {
    document.querySelectorAll("input").forEach(input => input.value = "");
}