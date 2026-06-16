import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'freelancer@esen.edu.sv', description: 'Correo institucional' })
  @IsEmail({}, { message: 'El correo electrónico no es válido' })
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'Password123', description: 'Contraseña del usuario' })
  @IsString()
  @IsNotEmpty()
  password: string;
}