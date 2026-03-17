# 🧠 Python Quiz Game

Um jogo de perguntas e respostas (Quiz) desenvolvido em Python para testar conhecimentos básicos de programação. O projeto foca em lógica de repetição, manipulação de listas e controle de tempo.

## 🚀 Funcionalidades

* **Sorteio Aleatório:** As perguntas são selecionadas de um banco de dados, mas a ordem nunca é a mesma a cada partida.
* **Limite de Rodada:** O quiz possui 8 perguntas no banco, mas seleciona apenas 5 por rodada para manter o dinamismo.
* **Cronometragem:** O sistema calcula exatamente quanto tempo o usuário levou para concluir o desafio.
* **Cálculo de Performance:** Exibe a pontuação final e a porcentagem de acertos.
* **Histórico (Log):** Preparado para registrar os resultados em um arquivo local `.txt`.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando apenas bibliotecas nativas do Python (Standard Library), não sendo necessária a instalação de dependências externas:

* `random`: Para o embaralhamento dos índices das perguntas.
* `time`: Para controle de pausas (`sleep`) e cálculo de duração.
* `datetime`: Para registro de data e hora local.

## 📖 Como Funciona o Código?

A lógica principal do programa segue estes passos:

1.  **Estrutura de Dados:** As perguntas, opções e respostas estão armazenadas em listas sincronizadas por índices.
2.  **Sistema de Índices:** Em vez de embaralhar as perguntas diretamente, o código embaralha uma lista de números `[0, 1, 2...7]`. Isso garante que a pergunta `X` sempre corresponda à resposta `X`.
3.  **Loop de Jogo:** Um laço `while` permite que o usuário jogue múltiplas vezes sem precisar reiniciar o script.
4.  **Validação:** O sistema compara a entrada do usuário (1 a 4) com o valor armazenado na lista de gabarito.

