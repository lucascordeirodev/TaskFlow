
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
    const mensagem = mensagem.value;

    if (conclusao < inicio) {
        mensagem.textContent = "A data de conclusão não pode ser antes da data de início.";
        return;
    }

    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    const novaTarefa = {
        id: Date.now(),
        nome: nome,
        descricao: descricao,
        dataInicio: inicio,
        dataConclusao: conclusao,
        concluida: false
    };

    tarefas.push(novaTarefa);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    mensagem.style.color = "green";
    mensagem.textContent = "Tarefa cadastrada com sucesso!";

    formulario.reset();

    setTimeout(() =>{
     window.location.href = "../Tarefas/Tarefas.html";

    }, 1500);

});