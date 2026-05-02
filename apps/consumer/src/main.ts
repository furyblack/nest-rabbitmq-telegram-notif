import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConsumerModule } from './consumer.module';
import { NOTIFICATION_QUEUE } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    ConsumerModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RMQ_URL || 'amqp://localhost:5672'],
        queue: NOTIFICATION_QUEUE,
        noAck: false,
        queueOptions: { durable: true },
      },
    },
  );
  await app.listen();
}
bootstrap();
