# Qintess Project - Sistema de Gestão de Funcionários e Dependentes

Este é um sistema fullstack para gerenciamento de funcionários e seus dependentes, desenvolvido com React no frontend e Node.js com Express no backend.

## 🚀 Tecnologias Utilizadas

### Backend

- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- Docker & Docker Compose
- Swagger para documentação da API

### Frontend

- React
- Vite
- CSS Modules
- Axios para requisições HTTP

## 📋 Pré-requisitos

- Docker e Docker Compose instalados
- Node.js (versão 18 ou superior)
- npm ou yarn

## 🔧 Como Rodar o Projeto

1. **Clone o repositório**

```bash
git clone https://github.com/vadenilsonJr/qintess-projetct.git
cd qintess-projetct
```

2. **Inicie os containers Docker**

```bash
docker-compose up -d
```

O projeto será iniciado com:

- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- Banco de dados PostgreSQL: porta 5432

## 📚 Estrutura do Projeto

```
qintess/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── config/
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── Dockerfile
└── docker-compose.yml
```

## 🛣️ Rotas da API

### Funcionários

- **GET** `/funcionarios`

  - Lista todos os funcionários
  - Retorno: Array de funcionários

- **GET** `/funcionario/:id`

  - Busca um funcionário específico
  - Parâmetros: ID do funcionário
  - Retorno: Dados do funcionário

- **POST** `/funcionario`

  - Cria um novo funcionário
  - Body:
    ```json
    {
      "name": "Nome do Funcionário",
      "email": "email@exemplo.com"
    }
    ```

- **PUT** `/funcionario/:id`

  - Atualiza dados do funcionário
  - Parâmetros: ID do funcionário
  - Body: Dados a serem atualizados

- **DELETE** `/funcionario/:id`
  - Remove um funcionário
  - Parâmetros: ID do funcionário

### Dependentes

- **GET** `/dependentes`

  - Lista todos os dependentes
  - Retorno: Array de dependentes

- **GET** `/dependente/:id`

  - Busca um dependente específico
  - Parâmetros: ID do dependente
  - Retorno: Dados do dependente

- **POST** `/dependente`

  - Cria um novo dependente
  - Body:
    ```json
    {
      "funcionario_id": 1,
      "name": "Nome do Dependente",
      "telefone": "(11) 98765-4321",
      "status": "Ativo"
    }
    ```

- **PUT** `/dependente/:id`

  - Atualiza dados do dependente
  - Parâmetros: ID do dependente
  - Body: Dados a serem atualizados

- **DELETE** `/dependente/:id`
  - Remove um dependente
  - Parâmetros: ID do dependente

## 💻 Funcionamento da Aplicação

### Frontend

1. **Dashboard**

   - Visão geral dos funcionários e dependentes
   - Acesso rápido às principais funcionalidades

2. **Gestão de Funcionários**

   - Listagem com busca e filtros
   - Formulário para cadastro/edição
   - Opção de exclusão

3. **Gestão de Dependentes**
   - Listagem vinculada ao funcionário
   - Formulário para cadastro/edição
   - Opção de exclusão

### Backend

1. **Arquitetura MVC**

   - Models: Definição das entidades e relacionamentos
   - Controllers: Lógica de controle das requisições
   - Services: Regras de negócio
   - Routes: Definição dos endpoints

2. **Validações**

   - Validação de dados de entrada
   - Tratamento de erros
   - Respostas padronizadas

3. **Banco de Dados**
   - PostgreSQL com Sequelize ORM
   - Migrations para versionamento do banco
   - Relacionamentos entre funcionários e dependentes

## 🔍 Monitoramento e Logs

- Logs de erro no console
- Tratamento de exceções
- Respostas HTTP padronizadas com códigos de status apropriados

## 🛡️ Boas Práticas Implementadas

1. **Arquitetura**

   - Separação clara de responsabilidades
   - Uso de padrões de projeto
   - Clean Code e SOLID

2. **Segurança**

   - Validação de inputs
   - Sanitização de dados
   - Tratamento adequado de erros

3. **Performance**
   - Otimização de consultas
   - Caching quando apropriado
   - Carregamento otimizado de recursos

## ✍️ Autor

- **Vadenilson Jr** - [GitHub](https://github.com/vadenilsonJr)
