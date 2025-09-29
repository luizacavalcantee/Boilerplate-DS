# 📚 Boilerplate de Backend Node.js com Prisma e PostgreSQL

## 🚀 Visão Geral

Este repositório serve como um **boilerplate (código base)** para a disciplina de Desenvolvimento de Software, oferecendo uma estrutura de backend moderna, robusta e modular. Utilizamos **Node.js/Express**, **TypeScript** e **Prisma ORM** com **PostgreSQL**, tudo orquestrado via **Docker** para garantir um ambiente de desenvolvimento idêntico para todos.

## 🛠️ Tecnologias Utilizadas

| Categoria | Tecnologia | Uso Principal |
| :--- | :--- | :--- |
| **Linguagem** | TypeScript | Tipagem estática e maior segurança de código. |
| **Runtime** | Node.js | Execução do código JavaScript/TypeScript no backend. |
| **Framework** | Express | Criação da API REST. |
| **Banco de Dados** | PostgreSQL | SGBD robusto e relacional. |
| **ORM** | Prisma | Mapeamento Objeto-Relacional e migrations de DB. |
| **Gerenciador** | PNPM | Gerenciador de pacotes rápido e eficiente. |
| **Orquestração** | Docker/Docker Compose | Criação de ambientes isolados e portáveis (DB e Server). |

-----

## 🏗️ Estrutura do Projeto

A organização do código segue o padrão de **Camadas e Módulos**, visando a escalabilidade e a separação de responsabilidades (SOLID). O diretório principal é `backend/src`.

```
backend/
├── node_modules/       (Dependências PNPM)
├── prisma/             (Esquema do DB e Migrations)
│   ├── migrations/     (Histórico de alterações do DB)
│   └── schema.prisma   (Definição do modelo de dados)
├── src/                (Códido Fonte da Aplicação)
│   ├── controllers/    (Recebe requisições e chama a lógica de negócio)
│   ├── database/       (Inicialização do cliente Prisma)
│   ├── DTOs/           (Data Transfer Objects - Tipagem para entrada/saída de dados)
│   ├── middlewares/    (Funções executadas antes/depois dos controllers, ex: Auth)
│   ├── repositories/   (Camada de Acesso ao Banco de Dados (CRUD))
│   ├── routes/         (Definição das rotas da API)
│   ├── app.ts          (Configurações do Express e middlewares globais)
│   └── server.ts       (Ponto de entrada: Inicia o servidor)
├── .env.example        (Exemplo das variáveis de ambiente)
├── docker-compose.yml  (Define e interliga os contêineres: server e db)
└── package.json        (Scripts e dependências do projeto)
```

-----

## ⚙️ Guia de Instalação e Execução

Para rodar o projeto, usaremos o **Docker Compose** para iniciar o banco de dados e o servidor, garantindo que o ambiente seja idêntico para todos.

### Pré-requisitos

1.  **Docker Desktop:** Instalado e em execução.
2.  **PNPM:** Recomendado, mas o `package.json` funciona com `npm` ou `yarn` se necessário.

### Passo 1: Configurar Variáveis de Ambiente

Crie o arquivo **`.env`** na pasta `backend/` e preencha-o com base no **`.env.example`**.

⚠️ **Atenção:** Para que os comandos do Prisma executados **fora do Docker** (na sua máquina) funcionem, você deve garantir que o `DATABASE_HOST` aponte para `localhost`.

| Variável | Valor Padrão no `.env` |
| :--- | :--- |
| `PROJECT_NAME` | `boilerplate-ds` |
| `SERVER_PORT` | `3001` |
| `DATABASE_HOST` | **`localhost`** (Importante para comandos locais) |
| `DATABASE_PORT` | `5432` |
| `DATABASE_USER` | `postgres` |
| `DATABASE_PASSWORD` | `docker` |
| `DATABASE_DB` | `boilerplate-ds` |

### Passo 2: Instalar Dependências Locais

Instale as dependências na sua máquina local.

```bash
pnpm i
```

### Passo 3: Iniciar a Infraestrutura (DB e Servidor)

Suba os contêineres de banco de dados (`db`) e servidor (`server`). O Docker Compose irá gerenciar as redes internas e o *healthcheck* do DB.

```bash
docker compose up --build -d
```

> O flag `-d` (detach) é usado para rodar os contêineres em segundo plano.

### Passo 4: Rodar Migrações do Prisma

Com o banco de dados online e acessível via `localhost:5432`, aplique o esquema inicial do Prisma e crie as tabelas.

```bash
pnpm run migration
```

> Este comando executa `prisma migrate dev --name init`. Ele lerá o `schema.prisma` e aplicará as alterações no seu DB.

### Passo 5: Acessar a Aplicação

Se tudo correu bem, seu servidor Node.js está rodando **dentro do Docker** e acessível na porta **3001** da sua máquina:

  * **API:** `http://localhost:3001`

Você pode verificar o status dos contêineres com:

```bash
docker compose ps
```

E ver os logs do servidor com:

```bash
docker compose logs server
```

-----

## 💡 Comandos Úteis do PNPM/Prisma

Para acelerar o desenvolvimento, use estes atalhos definidos no `package.json`:

| Comando | Descrição |
| :--- | :--- |
| `pnpm dev` | **Inicia o servidor e o `prisma generate` no modo *watch*** (Usado dentro do contêiner para desenvolvimento). |
| `pnpm start` | Compila (`build`) e inicia o código em produção. |
| `pnpm generate` | Gera o cliente Prisma (tipagem) a partir do `schema.prisma`. |
| `pnpm run migration` | Cria uma nova migration e aplica as alterações no DB. |
| `pnpm studio` | Abre o *Prisma Studio* (`http://localhost:5555`) para visualizar e editar dados do DB. |
| `docker compose down` | Para e remove os contêineres e a rede criados. |