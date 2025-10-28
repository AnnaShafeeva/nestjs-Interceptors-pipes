// src/user/validate-user.pipe.ts
import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { CreateUserDto } from './user.dto';

@Injectable()
export class ValidateUserPipe implements PipeTransform {
  transform(value: CreateUserDto) {
    if (!value || typeof value !== 'object') {
      throw new BadRequestException('Тело запроса должно быть объектом');
    }

    const { name, age } = value;

    if (!name || typeof name !== 'string') {
      throw new BadRequestException(
        'Поле name обязательно и должно быть строкой',
      );
    }

    if (!age || typeof age !== 'number' || age < 0 || age > 120) {
      throw new BadRequestException('Поле age должно быть числом от 0 до 120');
    }

    return value;
  }
}
