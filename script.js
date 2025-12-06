const ssContainer = document.getElementById("ss-container");
const main = document.getElementById("main-content");
const btnHome = document.getElementById("btn-home");
const btnLogin = document.getElementById("btn-login");
const btnCreate = document.getElementById("btn-create");
const snBox = document.querySelector(".sn-box");

// ———————————————————————
// REMOVER BOTÃO ATIVO
// ———————————————————————
function clearActive() {
    btnHome.classList.remove("active");
    btnLogin.classList.remove("active");
    btnCreate.classList.remove("active");
}



// ———————————————————————
// HOME
// ———————————————————————
function showHome() {
    clearActive();
    btnHome.classList.add("active");

    snBox.style.display = "block";
    ssContainer.style.display = "block";

    main.innerHTML = `
        <div class="hero">
            <h1>Planeje. Controle. Conquiste.</h1>
            <p>A plataforma inteligente para organizar sua vida financeira.</p>
            <button onclick="showCreate()">Começar Agora</button>
        </div>
    `;
}



// ———————————————————————
// LOGIN
// ———————————————————————
function showLogin() {
    clearActive();
    btnLogin.classList.add("active");

    snBox.style.display = "none";
    ssContainer.style.display = "none";

    main.innerHTML = `
        <div class="form-box">
            <h2>Entrar</h2>
            <input id="login-email" type="email" placeholder="Email">
            <input id="login-senha" type="password" placeholder="Senha">
            <button onclick="logarUsuario()">Entrar</button>
        </div>
    `;
}



// ———————————————————————
// LOGIN FAKE (TESTE)
// ———————————————————————
function logarUsuario() {
    localStorage.setItem("contaCriada", "sim");
    showHome();
}



// ———————————————————————
// CRIAR CONTA
// ———————————————————————
function showCreate() {
    clearActive();
    btnCreate.classList.add("active");

    snBox.style.display = "none";
    ssContainer.style.display = "none";

    main.innerHTML = `
        <div class="form-box">
            <h2>Criar Conta</h2>
            <input id="input-nome" type="text" placeholder="Seu nome">
            <input id="input-email" type="email" placeholder="Email">
            <input id="input-senha" type="password" placeholder="Senha">
            <button onclick="criarConta()">Criar Conta</button>
        </div>
    `;
}



// ———————————————————————
// SALVAR CONTA
// ———————————————————————
function criarConta() {
    localStorage.setItem("contaCriada", "sim");
    showHome();
}



// ———————————————————————
// ASSINATURAS (BOTÕES)
// ———————————————————————
document.querySelectorAll(".ss-btn").forEach(botao => {
    botao.addEventListener("click", () => {

        let temConta = localStorage.getItem("contaCriada");

        if (!temConta) {
            showCreate();
            return;
        }

        showPagamento();
    });
});



// ———————————————————————
// PAGAMENTO
// ———————————————————————
function showPagamento() {
    snBox.style.display = "none";
    ssContainer.style.display = "none";
    clearActive();

    main.innerHTML = `
        <div class="form-box">
            <h2>Pagamento</h2>
            <p>Escaneie o QR Code abaixo para finalizar sua assinatura.</p>
            <img src="qrcode.png" style="width:180px; margin-top:10px;">
          <button onclick="window.location.href='script.html'">acessar</button>
        </div>
    `;
}



// ———————————————————————
// EVENTOS DO MENU
// ———————————————————————
btnHome.onclick = showHome;
btnLogin.onclick = showLogin;
btnCreate.onclick = showCreate;


// Abrir na Home
showHome();
