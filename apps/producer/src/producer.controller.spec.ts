import { Test, TestingModule } from '@nestjs/testing';
import { ProducerController } from './producer.controller';
import { ClientProxy } from '@nestjs/microservices';
import { of, throwError } from 'rxjs';

describe('ProducerController', () => {
  let controller: ProducerController;
  let client: ClientProxy;

  const mockClientProxy = {
    emit: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProducerController],
      providers: [{ provide: 'NOTIF_SERVICE', useValue: mockClientProxy }],
    }).compile();

    controller = module.get<ProducerController>(ProducerController);
    client = module.get<ClientProxy>('NOTIF_SERVICE');
  });

  it('должен успешно отправить сообщение в RabbitMQ', async () => {
    const dto = { message: 'Тест' };
    mockClientProxy.emit.mockReturnValue(of(true));

    const result = await controller.sendNotification(dto);

    expect(client.emit).toHaveBeenCalledWith(
      'notification_created',
      expect.objectContaining({
        message: 'Тест',
        id: expect.any(String),
      }),
    );
    expect(result).toHaveProperty('status', 'Sent');
  });

  it('должен выбросить ошибку, если RabbitMQ недоступен', async () => {
    const dto = { message: 'Тест' };
    mockClientProxy.emit.mockReturnValue(
      throwError(() => new Error('RMQ Error')),
    );

    await expect(controller.sendNotification(dto)).rejects.toThrow('RMQ Error');
  });
});
