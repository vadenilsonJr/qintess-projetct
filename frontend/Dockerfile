# Build stage
FROM node:20-alpine

# Criar diretório da aplicação
WORKDIR /app

# Copiar package.json e yarn.lock (se existir)
COPY package*.json yarn*.lock* ./

# Instalar dependências
RUN yarn install --frozen-lockfile

# Copiar resto dos arquivos
COPY . .

# Expor a porta do Vite
EXPOSE 5173

# Configurar host para aceitar conexões externas
ENV VITE_HOST=0.0.0.0
ENV VITE_PORT=5173

# Comando para iniciar o servidor de desenvolvimento
CMD ["yarn", "dev", "--host", "0.0.0.0", "--port", "5173"]