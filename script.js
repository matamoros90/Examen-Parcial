let suma = 0;
let totalNotas = 0;
let mayores7 = 0;
let entre4y7 = 0;
let menores4 = 0;

while (true) {
  let nota = parseFloat(prompt("Ingrese una nota (0 para terminar):"));

  if (nota === 0) break;
  if (nota < 0 || nota > 10 || isNaN(nota)) {
    alert("Nota inválida, debe estar entre 0 y 10");
    continue;
  }

  suma += nota;
  totalNotas++;

  if (nota > 7) {
    mayores7++;
  } else if (nota >= 4 && nota <= 7) {
    entre4y7++;
  } else {
    menores4++;
  }
}

let resultado = document.getElementById("resultado");

if (totalNotas > 0) {
  let promedio = suma / totalNotas;
  let mensaje = "";

  if (promedio > 7 && promedio <= 10) {
    mensaje = "PROMOCIONADO";
  } else if (promedio >= 4 && promedio < 7) {
    mensaje = "REGULAR";
  } else if (promedio > 0 && promedio < 4) {
    mensaje = "REPROBADO";
  } else {
    mensaje = "ERROR EN PROMEDIO";
  }

  resultado.innerHTML = `
    <p>Promedio: ${promedio.toFixed(2)}</p>
    <p>Estado: ${mensaje}</p>
    <p>1. CUANTAS NOTAS SON MAYORES A  a 7: ${mayores7}</p>
    <p>2. CUANTAS NOTAS SON MAYORES O IGUALES A 4 Y MENORES A 7: ${entre4y7}</p>
    <p>3. CUANTAS NOTAS SON MENORES A 4: ${menores4}</p>
  `;
} else {
  resultado.innerHTML = "<p>No se ingresaron notas.</p>";
}