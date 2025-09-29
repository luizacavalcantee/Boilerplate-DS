# 🎨 Boilerplate de Frontend (Web)

## 🚀 Visão Geral

Este repositório contém o frontend (interface web) do nosso projeto de Desenvolvimento de Software. Ele foi configurado com tecnologias modernas para oferecer uma experiência de desenvolvimento rápida e eficiente.

Utilizamos o **Vite** para a criação do projeto, **React** com **TypeScript** para a lógica da aplicação, e o **Tailwind CSS** para um *design system* rápido e responsivo.

## 🛠️ Tecnologias Utilizadas

| Categoria | Tecnologia | Uso Principal |
| :--- | :--- | :--- |
| **Framework** | React | Construção da interface de usuário baseada em componentes. |
| **Linguagem** | TypeScript | Tipagem estática para maior segurança e previsibilidade no desenvolvimento. |
| **Bundler/Tooling** | **Vite** | Ferramenta de build extremamente rápida para desenvolvimento e produção. |
| **Estilização** | **Tailwind CSS** | Framework *utility-first* para construção de design responsivo e customizado. |
| **Gerenciador** | PNPM | Gerenciador de pacotes rápido e eficiente. |

-----

## 🏗️ Estrutura do Projeto

A estrutura segue o padrão comum de projetos React/Vite, focada na pasta `src/` para o código-fonte da aplicação.

```
frontend/
├── node_modules/       (Dependências PNPM)
├── public/             (Arquivos estáticos - imagens, ícones, etc.)
├── src/                (Códido Fonte da Aplicação)
│   ├── assets/         (Mídias e recursos que serão processados)
│   ├── index.css       (Configurações do Tailwind, CSS Global)
│   ├── main.tsx        (Ponto de entrada do React: Renderiza o App)
│   └── ...             (Seus componentes, rotas, hooks, etc.)
├── .gitignore          (Arquivos e pastas ignorados pelo Git)
├── index.html          (Página principal que hospeda o app React)
├── package.json        (Scripts e dependências do projeto)
└── vite.config.ts      (Configurações específicas do Vite)
```

-----

## 🎨 Sobre o Tailwind CSS

Este projeto utiliza o Tailwind CSS, uma biblioteca que permite estilizar componentes **diretamente no HTML/JSX** usando classes utilitárias (ex: `flex`, `pt-4`, `text-center`, `bg-blue-500`).

### Exemplo de Componente Estilizado

```jsx
// Em um arquivo de componente React
<button
  className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
>
  Botão Estilizado com Tailwind
</button>
```

**Dica:** É fundamental entender que não é necessário criar arquivos `.css` para a maioria das estilizações, pois o tailwind já estiliza no próprio HTML.

-----

## ⚙️ Guia de Instalação e Execução

Para rodar o frontend, você precisará apenas do Node.js e PNPM instalados na sua máquina local.

### Pré-requisitos

1.  **Node.js** (Versão `>=18.16` é a ideal).
2.  **PNPM** (Gerenciador de pacotes).

### Passo 1: Navegar para o Diretório

Certifique-se de que está na pasta correta do frontend.

```bash
cd frontend
```

### Passo 2: Instalar Dependências

Instale todas as dependências do projeto.

```bash
pnpm i
```

### Passo 3: Iniciar o Servidor de Desenvolvimento

O Vite iniciará o servidor com *Hot Module Replacement (HMR)*, que atualiza o navegador em tempo real ao salvar alterações no código.

```bash
pnpm run dev
```

Após a execução, o terminal indicará o endereço para acessar a aplicação (geralmente **http://localhost:5173/**).

### Comandos Úteis

| Comando | Descrição |
| :--- | :--- |
| `pnpm run dev` | Inicia o servidor de desenvolvimento (ambiente local). |
| `pnpm run build` | Compila o projeto para o ambiente de produção. |
| `pnpm run preview` | Serve o build de produção localmente para testes. |
| `pnpm run lint` | Executa o linter para verificar erros de formatação e padrões. |

-----

## 🔗 Próximos Passos (Integração)

Lembre-se que para o frontend funcionar corretamente, o **backend** deve estar rodando e acessível, geralmente em `http://localhost:3001` (conforme configurado na `README.md` do backend). Qualquer chamada à API deve ser direcionada para esse endereço\!