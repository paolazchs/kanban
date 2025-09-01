 // parte da logica do quadro kanban

document.addEventListener('DOMContentLoaded', () => {
  
  // seleciona o elemento pela class taks inserida no html 
  const tasks  = document.querySelectorAll('.task')

  // seleciona o elemento pela class dropzone inserida no html(colunas que aceitam drop)
  const dropzones = document.querySelectorAll('.dropzone')

  // adiciona o evento drag para cada card 
  tasks.forEach(task => {

    task.addEventListener("dragstart", e => {
      // armazena o id do card arrastado
      e.dataTransfer.setData('text/plain', task.id);

      // adiciona a opacidade para efeito visual
      task.classList.add("opacity-50");
    });
    
    // evento ocorre quando o card for solto 
    task.addEventListener("dragend", () => {
      task.classList.remove("opacity-50");
    });

  });


  dropzones.forEach(zone => {

    // evento que permite que os cards sejam colocados em outras colunas 
    zone.addEventListener("dragover", (e) => {
      e.preventDefault(); // Impede o comportamento padrão


    });

    // Evento chamado quando o card é realmente solto na coluna
    zone.addEventListener("drop", (e) => {

      // pega e guarda o car com base no seu id 
      const taskId = e.dataTransfer.getData("text/plain");

      // seleciona o card com base no id 
      const task = document.getElementById(taskId);

      // Se o card for encontrado, sera movido com sucesso para a coluna que o usuario desejar
      if (task) {
        zone.appendChild(task);
      }
    });
  });
});




