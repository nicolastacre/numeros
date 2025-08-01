function converter() {
  const input = parseFloat(document.getElementById("inputTemp").value);
  const de = document.getElementById("fromUnit").value;
  const para = document.getElementById("toUnit").value;
  const resultado = document.getElementById("resultado");

  if (isNaN(input)) {
    resultado.textContent = "Digite uma temperatura válida.";
    return;
  }

  let tempC;

  // Converter para Celsius
  switch (de) {
    case "celsius": tempC = input; break;
    case "fahrenheit": tempC = (input - 32) * 5/9; break;
    case "kelvin": tempC = input - 273.15; break;
  }

  // Converter de Celsius para a unidade final
  let final;
  switch (para) {
    case "celsius": final = tempC; break;
    case "fahrenheit": final = tempC * 9/5 + 32; break;
    case "kelvin": final = tempC + 273.15; break;
  }

  resultado.textContent = `Resultado: ${final.toFixed(2)}° ${para}`;
}

// Modo Escuro/Claro
function alternarModo() {
  document.body.classList.toggle("dark");
  const modoAtual = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("modo", modoAtual);
  atualizarBotao();
}

function atualizarBotao() {
  const botao = document.getElementById("modoBtn");
  botao.textContent = document.body.classList.contains("dark") ? "☀️ Modo Claro" : "🌙 Modo Escuro";
}

(function () {
  if (localStorage.getItem("modo") === "dark") {
    document.body.classList.add("dark");
  }
  atualizarBotao();
})();
