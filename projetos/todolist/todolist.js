function addTask() {
    let ul = document.getElementById("taskList");
    let tarefa = document.getElementById("taskInput").value;

    let item = document.createElement("li");
    item.innerHTML = tarefa;

    let excluir = document.createElement("button")
    excluir.textContent = "Excluir"
    excluir.onclick = function () {
        item.remove();
    }

    let editar = document.createElement("button")
    editar.textContent = "Editar"
    editar.onclick = function () {
        tarefaNew = prompt("digite o que tu quer:")
        item.textContent = tarefaNew
    }

    item.appendChild(editar);
    item.appendChild(excluir)

    ul.appendChild(item);
}