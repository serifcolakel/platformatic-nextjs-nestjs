import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { HelloResponse, TimeResponse } from './app.model';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): HelloResponse {
    return this.appService.getHello();
  }

  @Get('time')
  getTime(): TimeResponse {
    return this.appService.getTime();
  }

  @Get('health')
  getHealthCheck() {
    return this.appService.getHealthCheck();
  }
}
