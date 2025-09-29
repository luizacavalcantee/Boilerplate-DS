# 🌐 Boilerplate DS - Desenvolvimento de Software (Full-Stack)

## 🎯 Visão Geral do Projeto

Bem-vindos ao **Boilerplate DS**\! Este repositório serve como a base completa (Full-Stack) para a disciplina de Desenvolvimento de Software. O objetivo é fornecer uma arquitetura moderna e escalável, dividida em dois grandes módulos: **Backend** (API) e **Frontend** (Interface Web).

Utilizamos **Docker Compose** para orquestrar o ambiente, garantindo que o banco de dados e os serviços de desenvolvimento iniciem de forma consistente para todos os monitores e alunos.

### 🏗️ Arquitetura

O projeto adota uma arquitetura de serviços separados, mas interligados:

| Módulo | Pasta | Tecnologias Principais | Acesso (Local) |
| :--- | :--- | :--- | :--- |
| **Backend (API)** | `backend/` | Node.js, TypeScript, Express, Prisma, PostgreSQL | `http://localhost:3001` |
| **Frontend (Web)** | `frontend/` | React, TypeScript, Vite, Tailwind CSS | `http://localhost:5173` |

-----

## 🛠️ Pré-requisitos e Ambiente

Antes de começar, certifique-se de que sua máquina está configurada com as ferramentas essenciais.

1.  **Docker Desktop:** Essencial para rodar o banco de dados (PostgreSQL) e o servidor de desenvolvimento do backend.
2.  **Node.js LTS (v20.x ou superior):** Necessário para rodar os scripts do PNPM localmente (migrações e comandos do frontend).
3.  **PNPM:** Gerenciador de pacotes rápido.

### ⚠️ Nota de Compatibilidade Node.js

Para evitar erros de compatibilidade com o **Vite** (Frontend) e dependências do **Prisma** (Backend), **é estritamente recomendado utilizar a versão LTS do Node.js (20.x ou superior)**.

-----

## 🚀 Guia de Configuração e Inicialização (Passo a Passo)

Siga esta ordem exata para configurar e iniciar o ambiente completo:

### Passo 1: Clone o Repositório e Instale Dependências

```bash
# 1. Clone o repositório
git clone [https://github.com/luizacavalcantee/Boilerplate-DS]
cd boilerplate-ds

# 2. Instale as dependências de ambos os projetos
# Frontend
cd client
pnpm install
cd .. 
# Backend
cd backend
pnpm install
```