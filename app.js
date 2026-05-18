// 1. MAPEADO DEL DOM
const NUMERO = document.getElementById("numero");
const RESULTADO = document.getElementById("resultado");
const BOX = document.getElementById("box");

function procesarPrimo() {
    const numero = parseInt(NUMERO.value);

    if (isNaN(numero) || numero < 2 || numero >= 100) {
        RESULTADO.innerHTML = `<span class="text-amber-500 font-bold">⚠️ Número fuera de rango (2-99)</span>`;
    } else {
        let incrementar = 2;
        let salir = false;
        let primerDivisor = 0;

        while (incrementar < numero && !salir) {
            if (numero % incrementar === 0) {
                salir = true;
                primerDivisor = incrementar;
            }

            incrementar++;
        }

        if (primerDivisor === 0) {
            RESULTADO.innerHTML = `
                <span class="text-[#a9927d] font-bold text-xl block mb-1">Resultado:</span>
                <span class="text-white text-md font-medium">El número <strong class="text-[#a9927d] text-xl font-black">${numero}</strong> es primo, no tiene divisores</span>
            `;
            BOX.style.borderColor = "#a9927d";
            BOX.style.boxShadow = "0 0 20px rgba(169, 146, 125, 0.15)";
        } else {
            RESULTADO.innerHTML = `
                <span class="text-[#a9927d] font-bold text-xl block mb-1">Resultado:</span>
                <span class="text-white/80 text-md">El número <strong class="text-red-400 text-xl font-black">${numero}</strong> no es primo,  es divisible por ${primerDivisor}</span>
            `;
            BOX.style.borderColor = "rgba(255, 255, 255, 0.05)";
            BOX.style.boxShadow = "none";
        }
    }
}
