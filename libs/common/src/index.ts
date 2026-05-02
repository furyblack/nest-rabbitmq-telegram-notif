import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateNotificationDto {
  @ApiProperty({
    example: 'Берем на работу? ^_^',
    description: 'Надо брать!',
  })
  @IsString()
  @IsNotEmpty()
  message: string;
}

export class SendNotificationDto extends CreateNotificationDto {
  @IsUUID()
  id: string;
}

export const NOTIFICATION_QUEUE = 'notification_queue';
