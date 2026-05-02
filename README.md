# 🔔 Notification System

Простая микросервисная система для отправки уведомлений в Telegram через RabbitMQ.

## 🛠 Технологии

- **Nest.js** (Monorepo)
- **RabbitMQ** (брокер сообщений)
- **Telegraf** (Telegram Bot API)
- **Docker** & **Docker Compose**
- **Swagger** (документация)

---

## 🚀 Как запустить

### 1. Переменные окружения

Создайте файл `.env` в корне проекта и заполните его по примеру:

TELEGRAM_BOT_TOKEN=ваш токен
TELEGRAM_CHAT_ID=ваш_id
RMQ_URL=amqp://rabbitmq:5672

### 2. Запуск в Docker

Все сервисы (RabbitMQ, Producer, Consumer) поднимаются одной командой:

Bash
docker-compose up --build

3. Использование (Swagger)
   После запуска API Продюсера доступно здесь:
   👉 http://localhost:3000/api

Нажмите Try it out на методе POST /notifications, введите текст и проверьте свой Telegram.

🧪 Тесты
Запуск всех тестов (идемпотентность, обработка ошибок, логика отправки):

npm run test
