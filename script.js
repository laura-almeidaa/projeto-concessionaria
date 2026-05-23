class Carro {
  constructor(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
  }

  buzinar() {
    alert(`O ${this.modelo} está buzinando: BEEP BEEP! 🚗`);
  }
}

function atualizarPreview() {
  const marca = document.getElementById("marca").value;
  document.getElementById("preview").textContent = marca;
}

function fabricarCarro() {
  const marca = document.getElementById("marca").value;
  const modelo = document.getElementById("modelo").value;
  const ano = Number(document.getElementById("ano").value);

  if (!marca || !modelo || !ano) {
    alert("Preencha todos os campos!");
    return;
  }

  const novoCarro = new Carro(marca, modelo, ano);

  const patio = document.getElementById("patio");
  const carroDiv = document.createElement("div");
  carroDiv.className = "carro";
  carroDiv.innerHTML = `
  <h3>${novoCarro.marca}</h3>
  <p><strong>Modelo:</strong> ${novoCarro.modelo}</p>
  <p><strong>Ano:</strong> ${novoCarro.ano}</p>
`;

  carroDiv.onclick = () => novoCarro.buzinar();


  patio.appendChild(carroDiv);

  document.getElementById("marca").value = "";
  document.getElementById("modelo").value = "";
  document.getElementById("ano").value = "";
  document.getElementById("preview").textContent = "";
}
