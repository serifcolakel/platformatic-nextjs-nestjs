import { Injectable } from '@nestjs/common';
import { HealthCheckResponse, HelloResponse, TimeResponse } from './app.model';

@Injectable()
export class AppService {
  getHello(): HelloResponse {
    // globalThis.platformatic.messaging.notify('application', 'info', { message: 'Hello requested' });

    return {
      data: {
        message: 'Hello World!',
      },
      status: 200,
    };
  }

  getTime(): TimeResponse {
    // globalThis.platformatic.messaging.notify('application', 'time', { timezone: 'UTC' });

    return {
      data: {
        time: new Date().toISOString(),
      },
      status: 200,
    };
  }

  getHealthCheck(): HealthCheckResponse {
    // globalThis.platformatic.messaging.notify('application', 'health', { status: 'ok' });

    return {
      data: {
        status: 'ok',
      },
      status: 200,
    };
  }
}
