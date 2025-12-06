document.addEventListener("DOMContentLoaded", () => {
    const initialInput = document.getElementById("initial");
    const monthlyInput = document.getElementById("monthly");
    const rateInput = document.getElementById("rate");
    const yearsInput = document.getElementById("years");
    const calculateBtn = document.getElementById("calculateBtn");
    const resultDiv = document.getElementById("result");
    const line = document.getElementById("trendLine");
    const svg = document.getElementById("chart");
    const svgWidth = 400;
    const svgHeight = 200;

    function calcularInvestimento() {
        const P = parseFloat(initialInput.value); // investimento inicial
        const M = parseFloat(monthlyInput.value); // aporte mensal
        const r = parseFloat(rateInput.value) / 100; // taxa anual
        const t = parseInt(yearsInput.value); // anos

        const valores = [];
        let total = P;

        for (let mes = 1; mes <= t*12; mes++) {
            total = total * Math.pow(1 + r/12, 1) + M;
            if (mes % 12 === 0) valores.push(total.toFixed(2)); // armazenar final do ano
        }

        return valores;
    }

    function atualizarGrafico(valores) {
        const numPoints = valores.length;
        const points = [];
        const maxValue = Math.max(...valores);

        for (let i = 0; i < numPoints; i++) {
            const x = (svgWidth / (numPoints - 1)) * i;
            const y = svgHeight - (valores[i]/maxValue * (svgHeight - 20)) - 10; // escala
            points.push(`${x},${y}`);
        }

        line.setAttribute("points", points.join(" "));
    }

    function exibirResultado(valores) {
        resultDiv.innerHTML = `<strong>Saldo ao final de cada ano:</strong><br>` +
            valores.map((v,i) => `Ano ${i+1}: R$ ${v}`).join("<br>");
    }

    calculateBtn.addEventListener("click", () => {
        const valores = calcularInvestimento();
        exibirResultado(valores);
        atualizarGrafico(valores);
    });

});