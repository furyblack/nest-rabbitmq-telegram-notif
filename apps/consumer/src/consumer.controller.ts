import { Controller, Logger } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import {
  Ctx,
  MessagePattern,
  Payload,
  RmqContext,
} from '@nestjs/microservices';
import { SendNotificationDto } from '@app/common';
import { Channel, Message } from 'amqplib';

@Controller()
export class ConsumerController {
  private readonly logger = new Logger(ConsumerController.name);
  private processedIds = new Set<string>();

  constructor(private readonly telegramService: TelegramService) {}

  @MessagePattern('notification_created')
  async handleNotification(
    @Payload() data: SendNotificationDto,
    @Ctx() context: RmqContext,
  ) {
    const channel = context.getChannelRef() as Channel;
    const originalMsg = context.getMessage() as Message;

    try {
      if (this.processedIds.has(data.id)) {
        this.logger.warn(`Duplicate message ignored: ${data.id}`);
        channel.ack(originalMsg);
        return;
      }

      this.logger.log(`Processing message: ${data.message} (ID: ${data.id})`);

      await this.telegramService.sendMessage(
        `Новое уведомление:\n${data.message}`,
      );

      this.processedIds.add(data.id);

      channel.ack(originalMsg);
      this.logger.log(`Successfully processed message: ${data.id}`);
    } catch (error: any) {
      this.logger.error(`Failed to process message: ${error.message}`);

      channel.nack(originalMsg, false, true);
    }
  }
}
