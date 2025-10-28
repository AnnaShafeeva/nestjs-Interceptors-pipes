import { Body, Controller, Get, Post, UsePipes } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './user.dto';
import { ValidateUserPipe } from './validation.pipe';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('users')
  @UsePipes(ValidateUserPipe)
  createUser(@Body() body: CreateUserDto) {
    return {
      message: 'Пользователь успешно создан',
      user: body,
    };
  }
}
