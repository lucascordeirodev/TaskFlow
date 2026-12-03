const sessao = JSON.parse(sessionStorage.getItem("usuarioLogado"));
const emailLogado = sessao ? sessao.emailUsuario : null;

if (!emailLogado) {
    window.location.href = "../Login/login.html";
}

const CHAVE_TAREFAS = "tarefas_" + emailLogado;

const formulario = document.getElementById("formTarefas");
const nomeTarefa = document.getElementById("nomeTarefa");
const descricaoTarefa = document.getElementById("descricaoTarefa");
const dataInicio = document.getElementById("dataInicio");
const dataConclusao = document.getElementById("dataConclusao");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = nomeTarefa.value.trim();
    const descricao = descricaoTarefa.value.trim();
    const inicio = dataInicio.value;
    const conclusao = dataConclusao.value;

    if (nome === "") {
        mensagem.style.color = "red";
        mensagem.textContent = "Digite um nome para a tarefa.";
        return;
    }

    if (conclusao < inicio) {
        mensagem.style.color = "red";
        mensagem.textContent = "A data de conclusão não pode ser antes da data de início.";
        return;
    }

    let tarefas = JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];

    const novaTarefa = {
        id: Date.now(),
        nome: nome,
        descricao: descricao,
        dataInicio: inicio,
        dataConclusao: conclusao,
        concluida: false
    };

    tarefas.push(novaTarefa);

    localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));

    mensagem.style.color = "green";
    mensagem.textContent = "Tarefa cadastrada com sucesso!";

    formulario.reset();

    setTimeout(() => {
        window.location.href = "../Tarefas/Tarefas.html";
    }, 1500);

});