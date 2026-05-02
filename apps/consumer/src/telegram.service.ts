import { Injectable, OnModuleInit } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot!: Telegraf;
  private readonly botToken = process.env.TELEGRAM_BOT_TOKEN || '';
  private readonly chatId = process.env.TELEGRAM_CHAT_ID || '';

  onModuleInit() {
    this.bot = new Telegraf(this.botToken);
  }

  async sendMessage(text: string) {
    await this.bot.telegram.sendMessage(this.chatId, text);
  }
}
