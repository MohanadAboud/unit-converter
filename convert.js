const convertBtn = document.getElementById("convert-btn");
const inputEl = document.getElementById("input-el");

const meter = document.getElementById("Meter");
const feet = document.getElementById("Feet");
const liters = document.getElementById("Liters");
const gallons = document.getElementById("Gallons");
const kilograms = document.getElementById("Kilograms");
const pounds = document.getElementById("Pounds");

const meterToFeet = 3.28084;
const literToGallon = 0.264172;
const kiloToPound = 2.20462;

convertBtn.addEventListener("click", function () {
  meter.textContent = `${inputEl.value} meters = ${(inputEl.value * meterToFeet).toFixed(3)} feet |`;
  feet.textContent = `| ${inputEl.value} feet = ${(inputEl.value / meterToFeet).toFixed(3)} meters`;
  liters.textContent = `${inputEl.value} liters = ${(inputEl.value * literToGallon).toFixed(3)} gallons |`;
  gallons.textContent = `| ${inputEl.value} gallons = ${(inputEl.value / literToGallon).toFixed(3)} liters`;
  kilograms.textContent = `${inputEl.value} kilograms = ${(inputEl.value * kiloToPound).toFixed(3)} pounds |`;
  pounds.textContent = `| ${inputEl.value} pounds = ${(inputEl.value / kiloToPound).toFixed(3)} kilograms`;
});
