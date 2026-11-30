const listaTarefas = document.getElementById("lista-tarefas");
const botoesFiltro = document.querySelectorAll(".filtros button");

let tarefas = [];
let filtroAtual = "todas";

// 1. FUNÇÃO PRINCIPAL: LÊ O LOCALSTORAGE E DESENHA NA TELA
function mostrarTarefas() {
    listaTarefas.innerHTML = "";
    
    const dadosSalvos = localStorage.getItem("tarefas");
    tarefas = dadosSalvos ? JSON.parse(dadosSalvos) : [];

        if (tarefas.length === 0) {
        listaTarefas.innerHTML = `
            <p style="text-align: center; padding: 20px; color: #777;">
                Nenhuma tarefa por aqui. Clique em "+ Nova Tarefa" para começar!
            </p>
        `;
        return;
    }

    // Lógica do Filtro
    let tarefasParaMostrar = tarefas;

    if (filtroAtual === "pendentes") {
        tarefasParaMostrar = tarefas.filter(tarefa => tarefa.concluida === false);
    } else if (filtroAtual === "concluidas") {
        tarefasParaMostrar = tarefas.filter(tarefa => tarefa.concluida === true);
    }

    if (tarefasParaMostrar.length === 0) {
        listaTarefas.innerHTML = `<p style="text-align: center; padding: 20px;">Nenhuma tarefa ${filtroAtual} encontrada.</p>`;
        return;
    }

    // Desenha os cards
    tarefasParaMostrar.forEach((tarefa) => {
        // Acha o index real da tarefa para os botões funcionarem
        const indexReal = tarefas.findIndex(t => t.id === tarefa.id);

        const item = document.createElement("div");
        item.classList.add("tarefa-item");

        const dataFim = tarefa.dataConclusao.split("-").reverse().join("/");
        
        const statusTexto = tarefa.concluida ? "Concluída" : "Pendente";
        const statusClasse = tarefa.concluida ? "concluida" : "pendente";

        item.innerHTML = `
            <div class="tarefa-info">
                <h2>${tarefa.nome}</h2>
                <p>${tarefa.descricao}</p>
                <small>Prazo: ${dataFim}</small>
            </div>
            
            <span class="status ${statusClasse}">${statusTexto}</span>

            <div class="tarefa-acoes">
                <button class="btn-concluir" onclick="concluirTarefa(${indexReal})">
                    ${tarefa.concluida ? 'Reabrir' : 'Concluir'}
                </button>
                <button class="btn-editar" onclick="editarTarefa(${indexReal})">Editar</button>
                <button class="btn-excluir" onclick="excluirTarefa(${indexReal})">Excluir</button>
            </div>
        `;
        
        listaTarefas.appendChild(item);
    });
}

// 2. AÇÕES DOS BOTÕES
function concluirTarefa(index) {
    tarefas[index].concluida = !tarefas[index].concluida;
    atualizarDados();
}

function excluirTarefa(index) {
    if (confirm("Excluir esta tarefa?")) {
        tarefas.splice(index, 1);
        atualizarDados();
    }
}

function editarTarefa(index) {
    const novoTitulo = prompt("Digite o novo nome da tarefa:", tarefas[index].nome);
    if (novoTitulo && novoTitulo.trim() !== "") {
        tarefas[index].nome = novoTitulo.trim();
        atualizarDados();
    }
}

// 3. FUNÇÃO AUXILIAR
function atualizarDados() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    mostrarTarefas();
}

// 4. ESCUTANDO OS CLIQUES NOS BOTÕES DE FILTRO
botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        filtroAtual = botao.getAttribute("data-filtro");
        
        // Remove a classe 'ativo' de todos e adiciona apenas no clicado
        botoesFiltro.forEach(b => b.classList.remove("ativo")); 
        botao.classList.add("ativo");

        mostrarTarefas();
    });
});

// 5. INICIA O SISTEMA (Já deixando o botão "Todas" marcado como ativo)
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector('.filtros button[data-filtro="todas"]').classList.add("ativo");
    mostrarTarefas();
});