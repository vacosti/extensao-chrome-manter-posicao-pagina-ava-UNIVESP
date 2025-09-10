// content.js

// Função para salvar a posição da barra de rolagem
const saveScrollPosition = (url) => {
  const scrollPosition = window.scrollY;
  chrome.storage.local.set({ [url]: scrollPosition }, () => {
    console.log(`[UNIVESP] Posição salva (${scrollPosition}) para ${url}`);
  });
};

// Função para restaurar a posição da barra de rolagem
const restoreScrollPosition = (url) => {
  chrome.storage.local.get(url, (result) => {
    if (result[url]) {
      const savedPosition = result[url];
      console.log(`[UNIVESP] Posição encontrada (${savedPosition}). Restaurando...`);

      // Tenta restaurar a posição várias vezes, pois o conteúdo pode demorar a carregar
      let attempts = 0;
      const interval = setInterval(() => {
        window.scrollTo(0, savedPosition);
        attempts++;
        // Se a posição foi restaurada corretamente ou após 10 tentativas, para.
        if (window.scrollY >= savedPosition - 5 || attempts > 10) {
          console.log(`[UNIVESP] Posição restaurada.`);
          clearInterval(interval);
          // Limpa o valor do storage para não ser usado novamente sem um novo clique
          chrome.storage.local.remove(url);
        }
      }, 200);
    }
  });
};

// Função para configurar o "ouvinte" de cliques nos botões
const setupClickListener = (url) => {
  console.log("[UNIVESP] Configurando ouvinte de cliques.");
  // Usa "mousedown" na window para máxima prioridade e captura
  window.addEventListener('mousedown', (event) => {
    // Procura pelo botão com a classe '.button-5' subindo na árvore DOM a partir do alvo do clique
    const button = event.target.closest('.button-5');
    if (button) {
      console.log("[UNIVESP] Botão '.button-5' clicado!");
      saveScrollPosition(url);
    }
  }, true); // Usa a fase de captura para garantir que nosso ouvinte execute primeiro
};


// --- LÓGICA PRINCIPAL ---

// O script é injetado em todos os frames.
// Só queremos que ele execute a lógica se estiver DENTRO de um iframe.
// A página principal (top) não tem os botões nem a barra de rolagem que nos interessa.
if (window.top !== window) {
  console.log('[UNIVESP] Script rodando DENTRO de um iframe:', window.location.href);

  // Usa a URL do iframe como chave única para salvar a posição
  const uniqueUrlKey = window.location.href;

  // Tenta restaurar a posição assim que o script é injetado
  restoreScrollPosition(uniqueUrlKey);

  // Configura o ouvinte de cliques para salvar a posição quando um botão for clicado
  setupClickListener(uniqueUrlKey);
} else {
  console.log('[UNIVESP] Script rodando na página principal (top). Nenhuma ação necessária aqui.');
}

