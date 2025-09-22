# Amigo Secreto - Desafio JavaScript

## Introdução

Este é um desafio prático para aplicar conhecimentos de **JavaScript** (manipulação de DOM, arrays, eventos, localStorage e algoritmos simples), integrado a um HTML e CSS já prontos. O objetivo é criar uma aplicação web interativa para gerenciar uma lista de amigos e realizar um sorteio de "Amigo Secreto".

A aplicação permite:

- Adicionar nomes de amigos via input e botão.
- Visualizar e gerenciar a lista (adicionar/remover/limpar).
- Realizar um sorteio aleatório completo, onde cada pessoa é pareada com outra como "amigo secreto" (sem repetições ou auto-sorteios).

Este projeto é ideal para praticar conceitos como:

- Arrays e métodos (push, splice, includes, forEach).
- Manipulação do DOM (createElement, appendChild, innerHTML).
- Eventos (onclick, addEventListener).
- Armazenamento local (localStorage).
- Algoritmos básicos (shuffle para embaralhamento aleatório).

## Tecnologias Usadas

- **HTML5**: Estrutura da página (index.html).
- **CSS3**: Estilos e layout responsivo (style.css), com fontes do Google Fonts.
- **JavaScript (ES6+)**: Lógica principal (app.js), incluindo validações, animações simples e persistência de dados.
- **Navegador**: Funciona em qualquer navegador moderno (Chrome, Firefox, etc.). Não requer servidor.

## Como Rodar o Projeto

1. **Baixe ou crie os arquivos**:

   - Crie uma pasta para o projeto (ex: `amigo-secreto`).
   - Salve o `index.html` fornecido.
   - Salve o `style.css` fornecido.
   - Salve o `app.js` atualizado (com as funcionalidades extras).
   - Crie pastas `assets/` e adicione as imagens mencionadas (amigo-secreto.png e play_circle_outline.png). Se não tiver, o app funciona sem elas (apenas sem ícones).

2. **Abra no navegador**:

   - Abra o arquivo `index.html` diretamente no navegador (duplo-clique ou arraste para o Chrome/Firefox).
   - A página carrega com o layout pronto: banner, input para nomes, lista vazia e botão de sortear.

3. **Teste as funcionalidades**:

   - Digite um nome e clique em "Adicionar" (valida se vazio ou duplicado).
   - Veja a lista crescer, com contador e botão "Limpar Lista".
   - Clique em "X" para remover itens.
   - Recarregue a página: a lista deve persistir (graças ao localStorage).
   - Clique em "Sortear Amigo": Veja a animação e os pares sorteados.

4. **Dicas de depuração**:
   - Abra o Console do navegador (F12 > Console) para ver erros.
   - Limpe o localStorage no Console com `localStorage.clear()` se quiser resetar.

## Funcionalidades

### Básicas (Requisito Original)

- **Adicionar nomes**: Digite no campo e clique "Adicionar". Nomes aparecem em uma lista `<ul>`.
- **Validar entrada**: Alerta se o campo estiver vazio.
- **Visualizar lista**: Nomes listados abaixo do input.
- **Sorteio aleatório**: Clique em "Sortear Amigo" para selecionar e exibir um resultado na `<ul id="resultado">`.

### Adicionais Implementadas (Para Expandir o Desafio)

- **Evitar duplicados**: Não permite adicionar o mesmo nome duas vezes (alerta e limpa o input).
- **Remover nomes**: Cada item da lista tem um botão "X" vermelho para remoção individual (com confirmação).
- **Limpar lista**: Botão "Limpar Lista" aparece dinamicamente quando há itens (com confirmação). Reseta tudo.
- **Contador de participantes**: Mostra "Total de amigos: X" abaixo da lista, atualizando em tempo real.
- **Persistência**: A lista é salva no localStorage do navegador. Recarregue a página e ela volta!
- **Sorteio avançado (sem repetição)**: Em vez de um nome só, embaralha a lista para criar um ciclo completo de pares (ex: A é secreto de B, B de C, etc.). Evita auto-sorteios. Requer ≥2 nomes.
- **Animação no sorteio**: Uma "roleta" simples troca nomes rapidamente por 2 segundos antes de revelar (usa setInterval/setTimeout). Adicione as regras CSS sugeridas para melhor visual.

**Autor**: [Renatha Alves de Lima]  
**Data**: [22/09/2025]  
**Versão**: 1.0 (com funcionalidades avançadas)
