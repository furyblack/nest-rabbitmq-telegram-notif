import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { SendNotificationDto, CreateNotificationDto } from '@app/common';
import { randomUUID } from 'crypto';
import { firstValueFrom } from 'rxjs';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('notifications')
@Controller('notifications')
export class ProducerController {
  constructor(@Inject('NOTIF_SERVICE') private client: ClientProxy) {}

  @Post()
  @ApiOperation({ summary: 'Отправить новое уведомление' })
  @ApiResponse({
    status: 201,
    description: 'Сообщение успешно отправлено в очередь.',
  })
  @ApiResponse({
    status: 400,
    description: 'Некорректные входные данные.',
  })
  async sendNotification(@Body() createDto: CreateNotificationDto) {
    const payload: SendNotificationDto = {
      id: randomUUID(),
      message: createDto.message,
    };

    await firstValueFrom(this.client.emit('notification_created', payload));

    return {
      status: 'Sent',
      messageId: payload.id,
    };
  }
}
