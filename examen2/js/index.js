function compararStrings() {
  let str1 = document.getElementById("txtCadena1").value;
  let str2 = document.getElementById("txtCadena2").value;

  if (str1 === "" || str2 === "") {
    alert("Por favor, ingresa ambos strings");
    return;
  }

  let diferencia = 0;
  let minLen = Math.min(str1.length, str2.length);
  let maxLen = Math.max(str1.length, str2.length);
  
  for (let i = 0; i < minLen; i++) {
    if (str1[i] !== str2[i]) {
      diferencia++;
    }
  }

  diferencia += (maxLen - minLen);

  document.getElementById("divResultado").innerHTML = 
    "Número de caracteres diferentes: " + diferencia;
}