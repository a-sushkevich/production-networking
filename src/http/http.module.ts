import { DynamicModule, Module } from '@nestjs/common';
import { HTTP_OPTIONS, HttpModuleOptions } from './http.types.js';
import { HttpService } from './http.service.js';
import {
  IDEMPOTENCY_STORE,
  InMemoryIdempotencyStore,
} from './idempotency-store.js';

@Module({})
export class HttpModule {
  static forRoot(options: HttpModuleOptions = {}): DynamicModule {
    const { ...moduleOptions } = options;

    return {
      module: HttpModule,
      global: true,
      providers: [
        HttpService,
        {
          provide: HTTP_OPTIONS,
          useValue: moduleOptions,
        },
        {
          provide: HTTP_OPTIONS,
          useClass: InMemoryIdempotencyStore,
        },
      ],
      exports: [HttpService, IDEMPOTENCY_STORE],
    };
  }
}
export { HTTP_OPTIONS };
