import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HttpModule } from './http/http.module.js';

@Module({
  imports: [
    HttpModule.forRoot({
      baseUrl: 'http://localhost:3000',
      timeoutMs: 3_000,
      keepAlive: {
        keepAliveMsecs: 30_000,
        maxSockets: 128,
        maxFreeSockets: 32,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
