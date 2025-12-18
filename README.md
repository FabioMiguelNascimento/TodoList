# Lista de Tarefas

Desafio Panvel de classe TodoList em TypeScript.

## Instalar

**Instale o TypeScript** globalmente via npm:
    ```bash
    npm install -g typescript
    ```

## Como Rodar

1.  **Instale o TypeScript** globalmente (se ainda não tiver):
    ```bash
    npm install -g typescript
    ```
2.  **Compile o projeto** (gera os arquivos em `./dist`):
    ```bash
    npm run build
    ```
3.  **Execute a aplicação**:
    ```bash
    npm run start
    ```

## Saída Esperada

```
Tarefa "Comprar pão" adicionada.
Tarefa "Estudar TypeScript" adicionada.
Tarefa "Comprar pão" marcada como concluída.
Tarefa "Fazer exercícios" adicionada.
Lista de Tarefas:
1. Comprar pão (finalizada)
2. Estudar TypeScript
3. Fazer exercícios
Tarefa "Estudar TypeScript" removida.
Lista de Tarefas:
1. Comprar pão (finalizada)
2. Fazer exercícios
Total de tarefas: 2
Tarefa "Comprar pão" já está finalizada.
Tarefa "Tarefa inexistente" não encontrada para marcar como concluída.
```