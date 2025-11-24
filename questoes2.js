document.getElementById("questao1").addEventListener("click", function() {
     let a = prompt ("Digite o valor de a: ");
     let aNum = Number (a);

     let b = prompt ("Digite o valor de b : ");
     let bNum = Number (b);

     let c = prompt ("Digite o valor de c: ");
     let cNum = Number (c);

     let soma = aNum + bNum

     if (soma > cNum) {
        alert("O resultado da soma de A e B é: " + soma + " e é maior que c (" + cNum + ")"); 
     }

     else {
        alert ("O resultado da soma de A e B é: " + soma + " e é menor que C (" + cNum + ")");
     }
    });


    document.getElementById("questao2").addEventListener("click", function() {
        let numero = prompt ("Digite um número: ");
        let num = Number (numero);

        if (num % 2 === 0) {
            alert ("O número " + num + " é PAR.")
        }

        else {
            alert ("O número " + num + " é ÍMPAR.")
        }
        
    });


    document.getElementById("questao3").addEventListener("click", function() {
        let a = prompt ("Digite o valor de a: ");
        let aNum = Number (a);

        let b = prompt ("Digite o valor de b: ");
        let bNum = Number (b);

        if (aNum == bNum) {
            let soma = aNum + bNum;
            alert ("A soma desses números é igual a: " + soma);
        }
        
        else {
            let produto = aNum * bNum;
            alert ("O produto desses números é igual a: " + produto);
        }
    });

    document.getElementById("questao4").addEventListener("click", function() {
        let numero = prompt ("Digite um número");
        let num = Number (numero);

        if (num >= 0) {
            let dobro = num * 2;
            alert ("O dobro deste número é: " + dobro);
        }

        else {
            let triplo = num * 3;
            alert ("O triplo deste número é: " + triplo);
        }
        
    });

    document.getElementById("questao5").addEventListener("click", function() {
        let numero = prompt ("Digite o valor de a: ");
        let num = Number (numero);

        if (num % 2 == 0) {
            let soma1 = num + 5;
            alert (soma1);
        }

        else {
            let soma2 = num + 8;
            alert (soma2);
        }

        
    });

    document.getElementById("questao6").addEventListener("click", function() {
        let sexo = prompt ("Digite seu sexo (M/F): ");

        let altura = prompt ("Digite sua altura em metros (ex: 1.70): ");
        let h = Number (altura);

        if (sexo == "M") {
            homem = (72.7 * h) - 58;
            alert ("Seu peso  ideial é: " + homem);
        }

        else {
            mulher = (62.1 * h) - 44.7;
            alert ("Su peso ideal é: " + mulher);
        }
        
    });

    document.getElementById("questao7").addEventListener("click", function() {
        let peso = prompt ("Digite seu peso: ");
        let p = Number (peso);

        let altura = prompt ("Digite sua altura: ");
        let a = Number (altura);

        let imc =  p/(a*a)
        let condicao = "";

         if (imc < 18.5) {
        condicao = "Abaixo do peso";
      } else if (imc < 25) {
        condicao = "Peso normal";
      } else if (imc < 30) {
        condicao = "Acima do peso";
      } else {
        condicao = "Obeso";
    }

    alert("Seu IMC é: " + imc.toFixed(2) + "\nCondição: " + condicao);
    });

    