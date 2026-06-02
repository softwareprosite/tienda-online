import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoriaDto {
  @ApiProperty({ description: 'Nombre de la categoria', example: 'Electronica' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  @ApiProperty({ description: 'Descripcion de la categoria', example: 'Productos electronicos y gadgets' })
  @IsString()
  @IsNotEmpty({ message: 'La descripcion es requerida' })
  descripcion: string;
}
