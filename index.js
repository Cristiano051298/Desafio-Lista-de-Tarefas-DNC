const listaTarefas = document.getElementById('listadeTarefas');
const nomeInput = document.getElementById('tarefa');
const etiquetaInput = document.getElementById('etiqueta');
const botaoAdicionar = document.getElementById('adicionarTarefa');
const contador = document.getElementById('contador');

let tarefas = [];

//Salvar no localStorage
const salvarNoLocalStorage = (tasks) => {
    window.localStorage.setItem('tasks', JSON.stringify(tarefas));
}

//Salvar no localStorage

const getTasksFromLocalStorage = () => {
    const localTasks = window.localStorage.getItem('tasks');
    return localTasks ? JSON.parse(localTasks) : [];
}

//Adicionaer uma nova tarefa

botaoAdicionar.addEventListener('click', () => {
    const nome = nomeInput.value.trim();
    const etiqueta = etiquetaInput.value.trim();

if(nome && etiqueta) {
    const novaTarefa = {
        id:Date.now(),
        nome,
        etiqueta,
        data: new Date().toLocaleDateString(),
        concluida: false
    };

    tarefas.push(novaTarefa);

    salvarNoLocalStorage();
    
    renderizarTarefa(novaTarefa);
    atualizarContador();

    nomeInput.value = '';
    etiquetaInput.value= '';
    }
})

//Criar uma tarefa

function renderizarTarefa(tasks) {
    const div = document.createElement('div');
  div.classList.add('tasks');
  if (tasks.concluida) {
    div.classList.add('done');
  }

  const conteudo = document.createElement('div');
  conteudo.innerHTML = `
            <div class="descriçao">${tasks.nome}</div>
            <div class="complemento">
                <p class="tipo">${tasks.etiqueta}</p>
                <div class="data">Criado em: ${tasks.data}</div>
            </div>
  `;

  const acao = document.createElement('div');

  if (tasks.concluida) { // Certifique-se de usar 'tasks' ou 'tarefa' conforme seu objeto
    const icone = document.createElement('img');
    
    // 1. Defina o caminho da imagem aqui:
    icone.src = 'ok.svg'; 
    
    // 2. Adicione um texto alternativo por acessibilidade:
    icone.alt = 'Tarefa concluída';
    
    icone.classList.add('ok');
    acao.appendChild(icone);
  } else {
    const botao = document.createElement('button');
    botao.classList.add('check-label-container');
    botao.textContent = 'Concluir';
    botao.addEventListener('click', () => concluirTarefa(tasks.id));
    acao.appendChild(botao);
  }

  div.appendChild(conteudo);
  div.appendChild(acao);
  listaTarefas.appendChild(div);
}

//Marcação das tarefas como concluídas

function concluirTarefa(id) {
  const index = tarefas.findIndex(t => t.id === id);
  if (index !== -1) {
    tarefas[index].concluida = true;
    salvarNoLocalStorage();
    atualizarLista();
  }
}

//removendo tasks concluidas
const removeDoneTasks = () => {
    // Filtramos o array para manter apenas as que NÃO (.concluida é falso) estão prontas
    tarefas = tarefas.filter(t => t.concluida === false);
    
    // Após filtrar (remover), precisamos salvar e atualizar a tela
    salvarNoLocalStorage();
    atualizarLista();
}

const btnLimpar = document.querySelector(".removerTarefasConcluidas");
    if(btnLimpar) {
       btnLimpar.addEventListener("click", removeDoneTasks);
}

//Actualização da lista de tarefas no DOM

function atualizarLista() {
  listaTarefas.innerHTML = '';
  tarefas.forEach(tasks => renderizarTarefa(tasks));
  atualizarContador();
}

//Actualização do contador

function atualizarContador() {
  const total = tarefas.filter(t => t.concluida).length;
  contador.textContent = `${total} tarefa(s) concluída(s)`;
}

// Ao carregar a página
window.addEventListener('DOMContentLoaded', () => {
    tarefas = getTasksFromLocalStorage();
    atualizarLista();
});

