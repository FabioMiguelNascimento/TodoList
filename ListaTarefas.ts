export class ListaTarefas {
    private tarefas: string[] = [];

    adicionar(tarefa: string): void {
        this.tarefas.push(tarefa);
        console.log(`Tarefa "${tarefa}" adicionada.`);
    }

    remover(tarefa: string): void {
        const index = this.tarefas.indexOf(tarefa);
        if (index > -1) {
            this.tarefas.splice(index, 1);
            console.log(`Tarefa "${tarefa}" removida.`);
        } else {
            console.log(`Tarefa "${tarefa}" não encontrada.`);
        }
    }

    listar(): string[] {
        console.log("Lista de Tarefas:");
        this.tarefas.forEach((tarefa, index) => {
            console.log(`${index + 1}. ${tarefa}`);
        });
        return this.tarefas;
    }

    marcar_concluida(tarefa: string): void {
        const index = this.tarefas.indexOf(tarefa);
        if (index > -1 && !this.tarefas[index].includes("(finalizada)")) {
            this.tarefas[index] = `${tarefa} (finalizada)`;
            console.log(`Tarefa "${tarefa}" marcada como concluída.`);
        } else if (index > -1 && this.tarefas[index].includes("(finalizada)")) {
            console.log(`Tarefa "${tarefa}" já está finalizada.`);
        }
        else {
            console.log(`Tarefa "${tarefa}" não encontrada para marcar como concluída.`);
        }
    }

    total(): number {
        const totalTarefas = this.tarefas.length;
        console.log(`Total de tarefas: ${totalTarefas}`);
        return totalTarefas;
    }
}
