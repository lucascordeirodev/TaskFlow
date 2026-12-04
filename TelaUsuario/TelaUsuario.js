const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const avatar = document.getElementById("avatar");
const btnSalvar = document.getElementById("btnSalvar");
const btnSair = document.getElementById("btnSair");

const sessao = JSON.parse(sessionStorage.getItem("usuarioLogado"));
const emailLogado = sessao ? sessao.emailUsuario : null;

if (!emailLogado) {
    window.location.href = "../Login/login.html";
}

const CHAVE_TAREFAS = "tarefas_" + emailLogado;

function carregarUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
}

function atualizarAvatar(nome) {
    if (nome.trim() === "") {
        avatar.textContent = "?";
        return;
    }
    avatar.textContent = nome.trim()[0].toUpperCase();
}

function carregarPerfil() {
    const usuario = carregarUsuarios().find(function(u) {
        return u.email === emailLogado;
    });

    if (!usuario) {
        return;
    }

    campoNome.value = usuario.nome;
    campoEmail.value = usuario.email;
    atualizarAvatar(usuario.nome);
}

function carregarResumo() {
    const tarefas = JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];

    const total = tarefas.length;

    const concluidas = tarefas.filter(function(tarefa) {
        return tarefa.concluida === true;
    }).length;

    const pendentes = total - concluidas;

    let porcentagem = 0;
    if (total > 0) {
        porcentagem = Math.round((concluidas / total) * 100);
    }

    document.getElementById("totalTarefas").textContent = total;
    document.getElementById("totalConcluidas").textContent = concluidas;
    document.getElementById("totalPendentes").textContent = pendentes;
    document.getElementById("textoProgresso").textContent = porcentagem + "% concluído";
    document.getElementById("barraPreenchida").style.width = porcentagem + "%";
}

btnSalvar.addEventListener("click", function() {
    const nome = campoNome.value.trim();

    if (nome === "") {
        alert("Digite seu nome.");
        return;
    }

    const usuarios = carregarUsuarios();

    const usuario = usuarios.find(function(u) {
        return u.email === emailLogado;
    });

    usuario.nome = nome;

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    atualizarAvatar(nome);
    alert("Alterações salvas com sucesso!");
});

btnSair.addEventListener("click", function() {
    sessionStorage.removeItem("usuarioLogado");
    window.location.href = "../TelaInicio/index.html";
});

if (emailLogado) {
    carregarPerfil();
    carregarResumo();
}