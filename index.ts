import { ListaTarefas } from "./ListaTarefas";

const minhaLista = new ListaTarefas();
minhaLista.adicionar("Comprar pão");
minhaLista.adicionar("Estudar TypeScript");
minhaLista.marcar_concluida("Comprar pão");
minhaLista.adicionar("Fazer exercícios");
minhaLista.listar();
minhaLista.remover("Estudar TypeScript");
minhaLista.listar();
minhaLista.total();
minhaLista.marcar_concluida("Comprar pão");
minhaLista.marcar_concluida("Tarefa inexistente");
