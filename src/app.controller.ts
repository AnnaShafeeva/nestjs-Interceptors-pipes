import {
  Body,
  Controller,
  Get,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './user.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('users')
  @UsePipes(ValidationPipe)
  createUser(@Body() userData: CreateUserDto) {
    return {
      message: 'Пользователь успешно создан',
      user: userData,
    };
  }
}
