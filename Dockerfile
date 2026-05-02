# Этап сборки
FROM node:20-alpine AS builder
WORKDIR /app

# Копируем конфиги
COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Устанавливаем ВСЕ зависимости (включая dev для сборки)
RUN npm install

# Копируем исходники
COPY . .

# Получаем аргумент, какое приложение собирать (по умолчанию producer)
ARG APP_NAME=producer
RUN npx nest build ${APP_NAME}

# Этап запуска
FROM node:20-alpine
WORKDIR /app

COPY --from=builder /app/package*.json ./
# Устанавливаем только продакшн зависимости
RUN npm install --only=production

# Копируем скомпилированные файлы конкретного приложения
ARG APP_NAME=producer
COPY --from=builder /app/dist/apps/${APP_NAME} ./dist

# Запуск (теперь файл всегда будет лежать в dist/main.js)
CMD ["node", "dist/main.js"]