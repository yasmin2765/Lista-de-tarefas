const taskInput = document.getElementById('taskInput');

const addBtn = document.getElementById('addBtn');

const taskList = document.getElementById('taskList');


// Carregar tarefas salvas
window.onload = () => {

    const tarefasSalvas =
        JSON.parse(localStorage.getItem('tarefas')) || [];

    tarefasSalvas.forEach(tarefa => {
        criarTarefa(tarefa.texto, tarefa.concluida);
    });

};


// Adicionar tarefa
addBtn.addEventListener('click', () => {

    adicionarTarefa();

});


// Adicionar apertando Enter
taskInput.addEventListener('keypress', (e) => {

    if(e.key === 'Enter'){
        adicionarTarefa();
    }

});


function adicionarTarefa(){

    const texto = taskInput.value.trim();

    if(texto === ''){
        alert('Digite uma tarefa!');
        return;
    }

    criarTarefa(texto, false);

    salvarTarefas();

    taskInput.value = '';

}


function criarTarefa(texto, concluida){

    const li = document.createElement('li');

    const span = document.createElement('span');

    span.classList.add('task-text');

    span.textContent = texto;

    if(concluida){
        span.classList.add('completed');
    }

    // Área dos botões
    const actions = document.createElement('div');

    actions.classList.add('actions');


    // Botão concluir
    const completeBtn = document.createElement('button');

    completeBtn.textContent = '✓';

    completeBtn.classList.add('complete-btn');

    completeBtn.addEventListener('click', () => {

        span.classList.toggle('completed');

        salvarTarefas();

    });


    // Botão deletar
    const deleteBtn = document.createElement('button');

    deleteBtn.textContent = '🗑';

    deleteBtn.classList.add('delete-btn');

    deleteBtn.addEventListener('click', () => {

        li.remove();

        salvarTarefas();

    });


    actions.appendChild(completeBtn);

    actions.appendChild(deleteBtn);

    li.appendChild(span);

    li.appendChild(actions);

    taskList.appendChild(li);

}


function salvarTarefas(){

    const tarefas = [];

    const items = document.querySelectorAll('li');

    items.forEach(item => {

        const texto =
            item.querySelector('.task-text').textContent;

        const concluida =
            item.querySelector('.task-text')
            .classList.contains('completed');

        tarefas.push({
            texto,
            concluida
        });

    });

    localStorage.setItem(
        'tarefas',
        JSON.stringify(tarefas)
    );

}