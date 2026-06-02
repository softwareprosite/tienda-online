import { IsString, IsNotEmpty, IsNumber, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductoDto {
  @ApiProperty({ description: 'ID de la categoria', example: 1 })
  @IsNumber({}, { message: 'El idCategoria debe ser un numero' })
  @IsNotEmpty({ message: 'El idCategoria es requerido' })
  idCategoria: number;

  @ApiProperty({ description: 'Nombre del producto', example: 'Laptop Dell XPS 13' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido' })
  nombre: string;

  @ApiProperty({ description: 'Descripcion del producto', example: 'Laptop ultradelgada con procesador Intel i7' })
  @IsString()
  @IsNotEmpty({ message: 'La descripcion es requerida' })
  descripcion: string;

  @ApiProperty({ description: 'Precio del producto', example: 1299.99 })
  @IsNumber({}, { message: 'El precio debe ser un numero' })
  @Min(0, { message: 'El precio debe ser mayor o igual a 0' })
  @IsNotEmpty({ message: 'El precio es requerido' })
  precio: number;

  @ApiProperty({ description: 'Cantidad en stock', example: 50 })
  @IsInt({ message: 'El stock debe ser un numero entero' })
  @Min(0, { message: 'El stock debe ser mayor o igual a 0' })
  @IsNotEmpty({ message: 'El stock es requerido' })
  stock: number;
}
