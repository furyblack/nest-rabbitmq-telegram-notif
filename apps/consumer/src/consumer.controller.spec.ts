import { Test, TestingModule } from '@nestjs/testing';
import { ConsumerController } from './consumer.controller';
import { TelegramService } from './telegram.service';
import { RmqContext } from '@nestjs/microservices';

describe('ConsumerController', () => {
  let controller: ConsumerController;
  let tgService: TelegramService;

  const mockTgService = { sendMessage: jest.fn() };
  const mockChannel = { ack: jest.fn(), nack: jest.fn() };
  const mockMsg = { content: 'test' };
  const mockContext = {
    getChannelRef: () => mockChannel,
    getMessage: () => mockMsg,
  } as unknown as RmqContext;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConsumerController],
      providers: [{ provide: TelegramService, useValue: mockTgService }],
    }).compile();

    controller = module.get<ConsumerController>(ConsumerController);
    tgService = module.get<TelegramService>(TelegramService);
    jest.clearAllMocks();
  });

  it('должен отправить сообщение в Telegram и сделать ACK', async () => {
    const payload = { id: 'uuid-1', message: 'Hello' };

    await controller.handleNotification(payload, mockContext);

    expect(tgService.sendMessage).toHaveBeenCalledWith(
      expect.stringContaining('Hello'),
    );
    expect(mockChannel.ack).toHaveBeenCalledWith(mockMsg);
  });

  it('не должен отправлять дубликат (идемпотентность) и должен сделать ACK', async () => {
    const payload = { id: 'duplicate-id', message: 'Hello' };

    await controller.handleNotification(payload, mockContext);
    await controller.handleNotification(payload, mockContext);

    expect(tgService.sendMessage).toHaveBeenCalledTimes(1);
    expect(mockChannel.ack).toHaveBeenCalledTimes(2);
  });

  it('должен сделать NACK, если отправка в Telegram завершилась ошибкой', async () => {
    const payload = { id: 'error-id', message: 'Fail' };
    mockTgService.sendMessage.mockRejectedValue(new Error('TG Down'));

    await controller.handleNotification(payload, mockContext);

    expect(mockChannel.nack).toHaveBeenCalledWith(mockMsg, false, true);
  });
});
