const sessao = JSON.parse(sessionStorage.getItem("usuarioLogado"));
const emailLogado = sessao ? sessao.emailUsuario : null;

if (!emailLogado) {
    window.location.href = "../Login/login.html";
}

const CHAVE_TAREFAS = "tarefas_" + emailLogado;

const listaTarefas = document.getElementById("lista-tarefas");
const botoesFiltro = document.querySelectorAll("[data-filtro]");

let filtroAtual = "todas";

function carregarTarefas() {
    return JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];
}

function salvarTarefas(tarefas) {
    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function formatarData(data) {
    if (!data) {
        return "Não informada";
    }
    const partes = data.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function nomePrioridade(nivel) {
    if (nivel === "baixa") {
        return "Baixa";
    }
    if (nivel === "alta") {
        return "Alta";
    }
    return "Média";
}

function criarBotao(texto, classe, acao, id) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = texto;
    botao.className = classe;
    botao.dataset.acao = acao;
    botao.dataset.id = id;
    return botao;
}

function mostrarTarefas() {
    const tarefas = carregarTarefas();
    listaTarefas.innerHTML = "";

    let quantidade = 0;

    tarefas.forEach(function(tarefa) {

        if (filtroAtual === "pendentes" && tarefa.concluida) {
            return;
        }
        if (filtroAtual === "concluidas" && !tarefa.concluida) {
            return;
        }

        quantidade = quantidade + 1;

        const nivel = tarefa.prioridade || "media";

        const item = document.createElement("article");
        item.className = "tarefa-item";

        const info = document.createElement("div");
        info.className = "tarefa-info";

        const titulo = document.createElement("h2");
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = tarefa.descricao;

        const datas = document.createElement("p");
        datas.textContent = "Início: " + formatarData(tarefa.dataInicio) +
            " | Conclusão: " + formatarData(tarefa.dataConclusao);

        info.appendChild(titulo);
        info.appendChild(descricao);
        info.appendChild(datas);

        const prioridade = document.createElement("span");
        prioridade.className = "prioridade " + nivel;
        prioridade.textContent = "Prioridade: " + nomePrioridade(nivel);

        const status = document.createElement("span");
        if (tarefa.concluida) {
            status.className = "status concluida";
            status.textContent = "Concluída";
        } else {
            status.className = "status pendente";
            status.textContent = "Pendente";
        }

        const acoes = document.createElement("div");
        acoes.className = "tarefa-acoes";

        if (!tarefa.concluida) {
            acoes.appendChild(criarBotao("Concluir", "btn-concluir", "concluir", tarefa.id));
        }
        acoes.appendChild(criarBotao("Editar", "btn-editar", "editar", tarefa.id));
        acoes.appendChild(criarBotao("Excluir", "btn-excluir", "excluir", tarefa.id));

        item.appendChild(info);
        item.appendChild(prioridade);
        item.appendChild(status);
        item.appendChild(acoes);

        listaTarefas.appendChild(item);
    });

    if (quantidade === 0) {
        const vazio = document.createElement("p");
        vazio.textContent = "Nenhuma tarefa encontrada.";
        listaTarefas.appendChild(vazio);
    }
}

botoesFiltro.forEach(function(botao) {
    botao.addEventListener("click", function() {

        botoesFiltro.forEach(function(b) {
            b.classList.remove("ativo");
        });
        botao.classList.add("ativo");

        filtroAtual = botao.dataset.filtro;
        mostrarTarefas();
    });
});

listaTarefas.addEventListener("click", function(event) {

    const acao = event.target.dataset.acao;
    if (!acao) {
        return;
    }

    const id = Number(event.target.dataset.id);
    let tarefas = carregarTarefas();

    const tarefa = tarefas.find(function(t) {
        return t.id === id;
    });

    if (acao === "concluir") {
        tarefa.concluida = true;
    }

    if (acao === "editar") {
        const novoTitulo = prompt("Novo título da tarefa:", tarefa.titulo);
        if (novoTitulo === null || novoTitulo.trim() === "") {
            return;
        }

        const novaDescricao = prompt("Nova descrição da tarefa:", tarefa.descricao);
        if (novaDescricao === null) {
            return;
        }

        tarefa.titulo = novoTitulo.trim();
        tarefa.descricao = novaDescricao.trim();
    }

    if (acao === "excluir") {
        const confirmar = confirm("Deseja realmente excluir esta tarefa?");
        if (!confirmar) {
            return;
        }

        tarefas = tarefas.filter(function(t) {
            return t.id !== id;
        });
    }

    salvarTarefas(tarefas);
    mostrarTarefas();
});

mostrarTarefas();