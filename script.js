
let tarefas = [];


const tarefaInput = document.getElementById("tarefaInput");
const listaTarefas = document.getElementById("listaTarefas");
const contadorPendentes = document.getElementById("contadorPendentes");


// Carregar itens salvos
function carregarTarefas() {

    let tarefasSalvas = localStorage.getItem("tarefas");

    if (tarefasSalvas !== null) {
        tarefas = JSON.parse(tarefasSalvas);
    }

}


// Salvar itens no local storage
function salvarTarefas() {

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

}


// Adicionar Itens
function adicionarTarefa() {

    let texto = tarefaInput.value;

    if (texto === "") {
        alert("Digite um item!");
        return;
    }

    let tarefa = {
        texto: texto,
        concluida: false
    };

    tarefas.push(tarefa);

    tarefaInput.value = "";

    salvarTarefas();

    mostrarTarefas();
}


// Mostrar itens
function mostrarTarefas(filtro = "todas") {

    listaTarefas.innerHTML = "";

    tarefas.forEach(function(tarefa, index) {

        if (filtro === "pendentes" && tarefa.concluida) {
            return;
        }

        if (filtro === "concluidas" && !tarefa.concluida) {
            return;
        }

        let li = document.createElement("li");
        li.className = "tarefa-item";

        if (tarefa.concluida) {
            li.classList.add("concluida");
        }

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;

        checkbox.addEventListener("change", function() {

            tarefa.concluida = checkbox.checked;

            salvarTarefas();

            mostrarTarefas(filtro);
        });

        // Texto
        let textoTarefa = document.createElement("span");
        textoTarefa.textContent = tarefa.texto;

        // Botão editar
        let editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn-editar";

        editar.addEventListener("click", function() {

            let novoTexto = prompt("Editar ítem:", tarefa.texto);

            if (novoTexto !== null && novoTexto.trim() !== "") {

                tarefa.texto = novoTexto.trim();

                salvarTarefas();

                mostrarTarefas(filtro);
            }

        });

        // Botão excluir
        let excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn-excluir";

        excluir.addEventListener("click", function() {

            tarefas.splice(index, 1);

            salvarTarefas();

            mostrarTarefas(filtro);

        });

        // Adicionando elementos na lista
        li.appendChild(checkbox);
        li.appendChild(textoTarefa);
        li.appendChild(editar);
        li.appendChild(excluir);

        listaTarefas.appendChild(li);

    });

    atualizarContador();
}


// Atualizar contador de intes pendentes
function atualizarContador() {

    let pendentes = 0;

    tarefas.forEach(function(tarefa) {

        if (!tarefa.concluida) {
            pendentes++;
        }

    });

    contadorPendentes.textContent = "Itens pendentes: " + pendentes;
}


// Limpar itens concluídos
function limparConcluidas() {

    tarefas = tarefas.filter(function(tarefa) {
        return !tarefa.concluida;
    });

    salvarTarefas();

    mostrarTarefas();
}



document.getElementById("adicionarBtn").addEventListener("click", adicionarTarefa);


// FILTROS
document.querySelectorAll("[data-filtro]").forEach(function(botao) {

    botao.addEventListener("click", function() {

        mostrarTarefas(botao.dataset.filtro);

    });

});


document.getElementById("limparConcluidas").addEventListener("click", limparConcluidas);


// CARREGAR E MOSTRAR ITENS AO ABRIR A PÁGINA
carregarTarefas();

mostrarTarefas();
