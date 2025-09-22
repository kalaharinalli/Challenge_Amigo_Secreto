// app.js - Amigo Secreto com funcionalidades avançadas

// Array para armazenar os nomes dos amigos
let amigos = [];

// Função para carregar dados do localStorage ao iniciar
function carregarDados() {
  const dadosSalvos = localStorage.getItem("amigosLista");
  if (dadosSalvos) {
    amigos = JSON.parse(dadosSalvos);
    atualizarListaAmigos();
  }
}

// Função para salvar dados no localStorage
function salvarDados() {
  localStorage.setItem("amigosLista", JSON.stringify(amigos));
}

// Função para adicionar um amigo
function adicionarAmigo() {
  const inputAmigo = document.getElementById("amigo");
  const nome = inputAmigo.value.trim();

  // Validação: se vazio
  if (nome === "") {
    alert("Por favor, digite um nome válido.");
    return;
  }

  // Evitar duplicados
  if (amigos.includes(nome)) {
    alert("Este nome já foi adicionado! Escolha outro.");
    inputAmigo.value = "";
    return;
  }

  // Adiciona o nome ao array
  amigos.push(nome);
  inputAmigo.value = "";

  // Salva e atualiza
  salvarDados();
  atualizarListaAmigos();
}

// Função para atualizar a lista de amigos na página
function atualizarListaAmigos() {
  const listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = "";

  // Remove contador e botão limpar antigos se existirem
  const contadorExistente = document.getElementById("contador");
  if (contadorExistente) contadorExistente.remove();
  const botaoLimparExistente = document.getElementById("botaoLimpar");
  if (botaoLimparExistente) botaoLimparExistente.remove();

  // Adiciona cada nome como um <li> com botão remover
  amigos.forEach(function (nome, indice) {
    const li = document.createElement("li");
    li.innerHTML = `
            ${nome} 
            <button class="remove-btn" onclick="removerAmigo(${indice})" aria-label="Remover ${nome}">X</button>
        `;
    listaAmigos.appendChild(li);
  });

  // Adiciona contador
  if (amigos.length > 0) {
    const contador = document.createElement("p");
    contador.id = "contador";
    contador.textContent = `Total de amigos: ${amigos.length}`;
    contador.style.textAlign = "center";
    contador.style.fontWeight = "bold";
    contador.style.margin = "10px 0";
    listaAmigos.parentNode.insertBefore(contador, listaAmigos.nextSibling);
  }

  // Adiciona botão limpar se houver itens
  if (amigos.length > 0) {
    const botaoLimpar = document.createElement("button");
    botaoLimpar.id = "botaoLimpar";
    botaoLimpar.textContent = "Limpar Lista";
    botaoLimpar.className = "button-clear";
    botaoLimpar.onclick = limparLista;
    botaoLimpar.style.margin = "10px auto";
    botaoLimpar.style.display = "block";
    listaAmigos.parentNode.insertBefore(
      botaoLimpar,
      contador ? contador.nextSibling : listaAmigos.nextSibling
    );
  }
}

// Função para remover um amigo específico
function removerAmigo(indice) {
  if (confirm(`Remover "${amigos[indice]}" da lista?`)) {
    amigos.splice(indice, 1);
    salvarDados();
    atualizarListaAmigos();
  }
}

// Função para limpar toda a lista
function limparLista() {
  if (confirm("Tem certeza que quer limpar toda a lista?")) {
    amigos = [];
    localStorage.removeItem("amigosLista");
    atualizarListaAmigos();
    // Limpa resultado
    document.getElementById("resultado").innerHTML = "";
  }
}

// Função para embaralhar array (Fisher-Yates shuffle)
function embaralharArray(array) {
  const novoArray = [...array]; // Copia o array
  for (let i = novoArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [novoArray[i], novoArray[j]] = [novoArray[j], novoArray[i]];
  }
  return novoArray;
}

// Função para sortear amigos secretos (sem repetição)
function sortearAmigo() {
  if (amigos.length < 2) {
    alert("Adicione pelo menos 2 nomes para um sorteio completo.");
    return;
  }

  // Animação simples: "roleta" por 2 segundos
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = '<li class="animating">Sorteando...</li>';
  const intervalo = setInterval(() => {
    const nomeAleatorio = amigos[Math.floor(Math.random() * amigos.length)];
    resultado.innerHTML = `<li class="animating">${nomeAleatorio}...</li>`;
  }, 200);

  setTimeout(() => {
    clearInterval(intervalo);

    // Embaralha para criar pares
    const sorteados = embaralharArray(amigos);
    // Ajusta para evitar auto-sorteio (se o último for o primeiro, troca com o anterior)
    if (sorteados[sorteados.length - 1] === sorteados[0]) {
      [sorteados[sorteados.length - 2], sorteados[sorteados.length - 1]] = [
        sorteados[sorteados.length - 1],
        sorteados[sorteados.length - 2],
      ];
    }

    // Exibe os pares
    resultado.innerHTML = "";
    sorteados.forEach((amigoSorteado, indice) => {
      const proximoIndice = (indice + 1) % sorteados.length;
      const li = document.createElement("li");
      li.className = "resultado-item";
      li.textContent = `${sorteados[proximoIndice]} é o amigo secreto de ${amigoSorteado}!`;
      resultado.appendChild(li);
    });
  }, 2000);
}

// Inicializa ao carregar a página
document.addEventListener("DOMContentLoaded", carregarDados);
