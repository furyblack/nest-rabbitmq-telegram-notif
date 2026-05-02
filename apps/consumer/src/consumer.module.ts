import { Module } from '@nestjs/common';
import { ConsumerController } from './consumer.controller';
import { ConsumerService } from './consumer.service';
import { TelegramService } from './telegram.service';

@Module({
  imports: [],
  controllers: [ConsumerController],
  providers: [ConsumerService, TelegramService],
})
export class ConsumerModule {}
