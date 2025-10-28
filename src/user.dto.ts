import { IsString, IsInt, Min, Max, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Имя должно быть строкой' })
  @IsNotEmpty({ message: 'Имя не может быть пустым' })
  name: string;

  @IsInt({ message: 'Возраст должен быть целым числом' })
  @IsNotEmpty({ message: 'Возраст не может быть пустым' })
  @Min(0, { message: 'Возраст не может быть отрицательным' })
  @Max(120, { message: 'Возраст не может быть больше 120 лет' })
  age: number;
}
