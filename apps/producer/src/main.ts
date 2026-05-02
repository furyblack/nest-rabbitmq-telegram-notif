import { NestFactory } from '@nestjs/core';
import { ProducerModule } from './producer.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  console.log('DEBUG: RMQ_URL is', process.env.RMQ_URL);
  const app = await NestFactory.create(ProducerModule);

  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('Notification System API')
    .setDescription('API для отправки уведомлений через RabbitMQ в телегу')
    .setVersion('1.0')
    .addTag('notifications')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.port ?? 3000);

  console.log(`Producer is running on: ${await app.getUrl()}`);
  console.log(`Swagger documentation: ${await app.getUrl()}/api`);
}
bootstrap();
