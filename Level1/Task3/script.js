function convertTemp() {
  const input = document.getElementById("tempInput").value;
  const unit = document.getElementById("unitSelect").value;
  const resultDiv = document.getElementById("result");

  const temp = parseFloat(input);

  if (isNaN(temp)) {
    resultDiv.textContent = "Please enter a valid number.";
    resultDiv.style.color = "red";
    return;
  }

  let c, f, k;

  if (unit === "C") {
    c = temp;
    f = (c * 9) / 5 + 32;
    k = c + 273.15;
  } else if (unit === "F") {
    f = temp;
    c = ((f - 32) * 5) / 9;
    k = c + 273.15;
  } else if (unit === "K") {
    k = temp;
    c = k - 273.15;
    f = (c * 9) / 5 + 32;
  }

  resultDiv.style.color = "#333";
  resultDiv.innerHTML = `
    Celsius: ${c.toFixed(2)}°C<br>
    Fahrenheit: ${f.toFixed(2)}°F<br>
    Kelvin: ${k.toFixed(2)}K
  `;
}
