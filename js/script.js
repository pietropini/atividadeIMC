
    const peso = 70;
    const altura = 1.80;
    const imc = peso / (altura * altura);

    function classificarIMC(valor) {
      if (valor < 18.5) return "Baixo peso";
      if (valor <= 24.9) return "Normal";
      if (valor <= 29.9) return "Pré-obeso";
      if (valor <= 34.9) return "Obeso I";
      if (valor <= 39.9) return "Obeso II";
      return "Obeso III";
    }

    document.getElementById("resultado").innerHTML = `
      <p>peso é : ${peso} kg</p>
      <p> altura é :${altura} m</p>
      <p> imc é :${imc}</p>
      <p> classificação é :${classificarIMC(imc)}</p>`;