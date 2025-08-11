function generateNumber() {
  const minInput = document.querySelector(".input-min");
  const maxInput = document.querySelector(".input-max");

  const min = Number(minInput.value);
  const max = Number(maxInput.value);

  if (isNaN(min) || isNaN(max)) {
    showAlert("Por favor, insira números válidos!");
    return;
  }

  if (min > max) {
    showAlert("O valor mínimo deve ser menor ou igual ao máximo!");
    return;
  }

  const result = Math.floor(Math.random() * (max - min + 1)) + min;

  showAlert(`Número sorteado: <strong>${result}</strong>`);
}

function showAlert(message) {
  const alertBox = document.getElementById('custom-alert');
  const alertMessage = document.getElementById('alert-message');
  alertMessage.innerHTML = message;
  alertBox.style.display = 'flex';
}

function closeAlert() {
  document.getElementById('custom-alert').style.display = 'none';
}
