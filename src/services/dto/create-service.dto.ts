import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional para Mamá Goyita', description: 'Título del servicio' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Diseño', description: 'Categoría del servicio' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'Incluye manual de marca y archivos vectoriales', description: 'Descripción detallada' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 125.00, description: 'Precio estimado en dólares' })
  @IsNumber()
  @Min(1)
  price: number;
}