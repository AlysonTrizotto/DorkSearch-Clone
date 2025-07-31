# 🔍 DorkSearch Clone

Um construtor de Google Dorks avançado e elegante, inspirado no DorkSearch original, mas com foco em uma experiência de usuário aprimorada e funcionalidades expandidas. Esta ferramenta permite que profissionais de segurança, pesquisadores e entusiastas construam e gerenciem suas consultas de busca avançadas no Google de forma intuitiva e eficiente.

## ✨ Funcionalidades

*   **Construtor de Dorks Interativo:** Crie dorks complexas combinando múltiplos operadores e termos de busca.
*   **Prévia da Dork em Tempo Real:** Visualize a dork final sendo construída enquanto você digita e seleciona os operadores.
*   **Cenários Comuns Pré-definidos:** Carregue rapidamente combinações de dorks para cenários específicos, como:
    *   Advisories and Vulnerabilities
    *   Error Messages
    *   Files Containing Juicy Info
    *   Files Containing Passwords
    *   Files Containing Usernames
    *   Footholds
    *   Network or Vulnerability Data
    *   Pages Containing Login Portals
    *   Sensitive Directories
    *   Sensitive Online Shopping Info
    *   Various Online Devices
    *   Vulnerable Files
    *   Vulnerable Servers
    *   Web Server Detection
    *   Open Ports
    *   SQL Injection
    *   Exposed Files
*   **Biblioteca de Dorks Expansiva:** Uma coleção categorizada de dorks pré-definidas, organizada em um formato de sanfona para fácil navegação e seleção.
*   **Histórico de Buscas:** Mantenha um registro das suas últimas dorks pesquisadas, com a opção de reexecutá-las ou limpar o histórico.
*   **Dorks Salvas Personalizadas:** Salve suas dorks favoritas para acesso rápido e fácil, com funcionalidades de carregar e deletar.
*   **Exportar/Importar Dorks:** Faça backup das suas dorks salvas ou compartilhe-as com outros, exportando-as e importando-as em formato JSON.
*   **Explicação Detalhada dos Operadores:** Um modal de ajuda com descrições claras de cada operador de Google Dork.
*   **Notificações Toast:** Feedback visual instantâneo para ações como salvar, importar e exportar dorks.
*   **Centralização da Lógica de Formatação:** A função `formatDorkArrayToString` garante consistência na construção das dorks.
*   **Interface de Usuário Otimizada:** Design limpo e responsivo, com espaçamentos adequados e botões intuitivos para uma experiência de usuário fluida.

## 🚀 Tecnologias Utilizadas

*   **React:** Biblioteca JavaScript para construção de interfaces de usuário.
*   **Bootstrap:** Framework de front-end para design responsivo e componentes de UI.
*   **React-Bootstrap:** Implementação dos componentes Bootstrap para React.
*   **Bootstrap Icons:** Biblioteca de ícones para aprimorar a estética visual.
*   **Local Storage:** Para persistência de dados no navegador do cliente (histórico e dorks salvas).

## ⚙️ Como Começar

Siga estas instruções para configurar e executar o projeto localmente.

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/en/) e o [npm](https://www.npmjs.com/) (gerenciador de pacotes do Node.js) instalados em sua máquina.

### Instalação

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/AlysonTrizotto/dorksearch-clone.git
    ```
2.  **Navegue até o diretório do projeto:**
    ```bash
    cd dorksearch-clone
    ```
3.  **Instale as dependências:**
    ```bash
    npm install
    ```
4.  **Configure a porta (opcional):**
    Para executar a aplicação em uma porta específica (ex: 4000), crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo:
    ```
    PORT=4000
    ```

### Executando a Aplicação

Para iniciar o servidor de desenvolvimento:

```bash
npm start
```

A aplicação será aberta automaticamente no seu navegador padrão (geralmente em `http://localhost:3000` ou na porta configurada no `.env`).

## 💡 Uso

*   **Construir Dorks:** Use os campos de seleção e entrada para adicionar operadores e termos.
*   **Cenários Comuns:** Selecione um cenário no dropdown para carregar dorks pré-definidas.
*   **Biblioteca de Dorks:** Explore a biblioteca de dorks categorizadas e adicione-as ao construtor.
*   **Pesquisar:** Clique no botão "Search" para executar a dork no Google.
*   **Salvar Dorks:** Clique em "Save Current Dork" para armazenar sua dork personalizada.
*   **Histórico/Dorks Salvas:** Acesse o menu superior para ver seu histórico de buscas e dorks salvas.
*   **Exportar/Importar:** Use os botões no modal de "Saved Dorks" para gerenciar seus backups.
*   **Limpar:** Clique em "Clear" para resetar o construtor de dorks.
*   **Ajuda:** Clique em "Help (Operators)" para entender o uso de cada operador.

## 🤝 Contribuições

Contribuições são bem-vindas! Se você tiver ideias para melhorias, encontrou um bug ou deseja adicionar novas funcionalidades, sinta-se à vontade para abrir uma issue ou enviar um pull request.

## 📄 Licença

Este projeto está licenciado sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Créditos

Desenvolvido por [Alyson Trizotto](https://github.com/AlysonTrizotto)