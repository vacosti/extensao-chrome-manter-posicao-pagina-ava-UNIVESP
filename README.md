# **Extensão Restaurador de Posição UNIVESP**

Esta é uma extensão simples para o Google Chrome projetada para melhorar a experiência de navegação no Ambiente Virtual de Aprendizagem (AVA) da UNIVESP.

## **Funcionalidades**

1. **Detecção Automática**: A extensão é ativada automaticamente apenas em páginas de cursos do AVA da UNIVESP (https\://ava.univesp.br/ultra/courses/\*).

2. **Salvar Posição**: Ao clicar em um botão para marcar uma atividade como "revista" (qualquer botão com a classe button-5), a extensão salva sua posição vertical (scroll) na página.

3. **Restaurar Posição**: Após a página recarregar, a extensão automaticamente rola a tela de volta para a posição exata onde você estava, permitindo que você continue de onde parou sem se perder.

## **Como Instalar**

Como esta é uma extensão não publicada, você precisa instalá-la manualmente no modo de desenvolvedor do Chrome.

1. **Baixe os Arquivos**: 

   - _Opção 1:_ Faça o download **manual** deste repositório para uma pasta local em seu computador:

     - Clique no botão verde **"<> Code"**.

     - Clique em Download Zip

   - _Opção 2:_ Clone este repositório para uma pasta local em seu computador:

     - Execute o Comando na sua pasta de trabalho**:** `git clone https://github.com/vacosti/extensao-chrome-manter-posicao-pagina-ava-UNIVESP.git`

2. **Abra as Extensões do Chrome**: Abra o Google Chrome, clique no menu de três pontos no canto superior direito e vá para Extensões > Gerenciar extensões.

3. **Ative o Modo de Desenvolvedor**: No canto superior direito da página de extensões, ative a opção "Modo de desenvolvedor".

4. **Carregue a Extensão**: Clique no botão "Carregar sem compactação".

   - Navegue até a pasta onde você salvou os arquivos deste repositório e selecione a pasta **src**.

5. **Pronto!**: A extensão estará instalada e ativa. Você pode desativá-la a qualquer momento na página de gerenciamento de extensões.

## **Como Funciona**

1. O arquivo manifest.json informa ao Chrome quais permissões a extensão precisa (apenas storage para salvar a posição temporariamente) e em quais sites ela deve ser executada.

2. O script content.js contém toda a lógica. Ele é injetado nas páginas da UNIVESP, onde fica aguardando o carregamento da página para restaurar a posição e os cliques nos botões para salvar a posição. Ele usa chrome.storage.session, que armazena a informação apenas até você fechar a aba, garantindo privacidade e segurança.
