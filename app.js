let userLogged = false;
let selectedPlan = null; // Guarda o plano clicado

// BOTÕES
const btnHome = document.getElementById("btnHome");
const btnLogin = document.getElementById("btnLogin");
const btnCreate = document.getElementById("btnCreate");

// ÁREAS
const main = document.getElementById("main");
const plansBox = document.getElementById("plans");


// ====================== HOME ======================
btnHome.onclick = () => {
    selectedPlan = null;
    plansBox.style.display = "block";
    main.innerHTML = "";
};


// ====================== LOGIN ======================
btnLogin.onclick = () => {
    plansBox.style.display = "none";

    main.innerHTML = `
        <div class="form-box">
            <h2>Entrar</h2>
            <input id="loginEmail" type="email" placeholder="Email">
            <input id="loginPass" type="password" placeholder="Senha">
            <button onclick="login()">Entrar</button>
        </div>
    `;
};


// ====================== CRIAR CONTA ======================
btnCreate.onclick = () => showCreateForm();

function showCreateForm() {
    plansBox.style.display = "none";

    main.innerHTML = `
        <div class="form-box">
            <h2>Criar Conta</h2>
            <input id="newName" type="text" placeholder="Nome">
            <input id="newEmail" type="email" placeholder="Email">
            <input id="newPass" type="password" placeholder="Senha">
            <button onclick="createAcc()">Criar Conta</button>
        </div>
    `;
}


// ====================== LOGIN (FAKE) ======================
function login() {
    userLogged = true;

    if (selectedPlan) {
        goPay(selectedPlan);
        return;
    }

    btnHome.click();
}


// ====================== CRIAR CONTA ======================
function createAcc() {
    userLogged = true;

    if (selectedPlan) {
        goPay(selectedPlan);
        return;
    }

    btnHome.click();
}



// ====================== PAGAMENTO ======================
function goPay(plan) {

    // Se não estiver logado, vai criar conta
    if (!userLogged) {
        selectedPlan = plan;
        showCreateForm();
        return;
    }

    selectedPlan = plan;

    const qrLinks = {
        basic: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=FinHub-BASIC",
        pro: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=FinHub-PRO",
        premium: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=FinHub-PREMIUM"
    };

    const price = {
        basic: "R$ 7,90",
        pro: "R$ 14,90",
        premium: "R$ 29,90"
    };

    plansBox.style.display = "none";

    main.innerHTML = `
        <div class="pay-box">
            <h1 class="pay-title">Pagamento do Plano ${plan.toUpperCase()}</h1>
            <p class="pay-price">${price[plan]}</p>

            <img class="qr-img" src="${qrLinks[plan]}" alt="QR Code">

            <button class="confirm-btn" onclick="finish()">Confirmar Pagamento</button>
        </div>
    `;
}



// ====================== FINALIZAR PAGAMENTO ======================
function finish() {
    main.innerHTML = `
        <div class="done-box">
            <h1>Pagamento Aprovado! 🎉</h1>
            <p>Seu plano foi ativado com sucesso.</p>
            <p>Obrigado por escolher o FinHub!</p>

            <button class="home-btn" onclick="btnHome.click()">Voltar para o Início</button>
        </div>
    `;
}

function showPremiumDashboard() {

    // segurança — só assinante entra
    if (!localStorage.getItem("assinante")) {
        main.innerHTML = "<h2>Acesso negado ❌</h2>";
        return;
    }

    plansBox.style.display = "none";

    main.innerHTML = `
        <div class="dash">

            <h1 class="dash-title">Painel Financeiro</h1>

            <div class="dash-cards">
                <div class="dash-card">
                    <h3>Renda Mensal</h3>
                    <p id="rendaTotal">R$ 0,00</p>
                </div>

                <div class="dash-card">
                    <h3>Gastos</h3>
                    <p id="gastosTotal">R$ 0,00</p>
                </div>

                <div class="dash-card">
                    <h3>Economia</h3>
                    <p id="economiaTotal">R$ 0,00</p>
                </div>
            </div>

            <h2 style="margin-top:30px;">Distribuição dos Gastos</h2>

            <canvas id="pizzaGrafico" width="300" height="300"></canvas>

            <div class="dash-menu">
                <button onclick="showGastos()">Gastos</button>
                <button onclick="showCalculadora()">Calculadora</button>
                <button onclick="showRelatorios()">Relatórios</button>
                <button onclick="showMetas()">Metas</button>
                <button onclick="showAnotacoes()">Anotações</button>
                <button onclick="showIA()">IA</button>
            </div>

        </div>
    `;

    desenharPizza();
}


// gráfico fake só para testar
function desenharPizza() {
    const ctx = document.getElementById("pizzaGrafico").getContext("2d");

    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Alimentação", "Contas", "Lazer", "Outros"],
            datasets: [{
                data: [40, 30, 20, 10]
            }]
        }
    });
}

// Atalho secreto para desenvolvedor
document.addEventListener("keydown", (e) => {

    // Pressione: CTRL + D
    if (e.ctrlKey && e.key === "d") {
        localStorage.setItem("assinante", "sim");
        showPremiumDashboard();
        alert("🔧 Modo desenvolvedor ativado! Você está vendo a área premium.");
    }

});


function mostrarTela(id) {
    document.getElementById("tela-planos").style.display = "none";
    document.getElementById("tela-criar").style.display = "none";
    document.getElementById("tela-pagamento").style.display = "none";

    document.getElementById(id).style.display = "block";
}