import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReviewsModule } from './reviews/reviews.module';
import { PrismaModule } from './nest/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    // Конфигурационный модуль NestJS
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Твой кастомный PrismaModule
    PrismaModule,
    ReviewsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}