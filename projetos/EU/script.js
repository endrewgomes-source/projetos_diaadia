
function Alista() {
    const nome = document.getElementById("nome").value;
    const ano = document.getElementById("ano").value;
    const nascimento = document.getElementById("anoN").value;
    const result = document.getElementById("result");

    let idade = ano - nascimento;

    if (idade >= 18) {
        result.innerHTML = "JÁ TÁ NA HORA";
    }
    else {
        result.innerHTML = `ESPERA MAIS ${18-idade}`;

    }
}