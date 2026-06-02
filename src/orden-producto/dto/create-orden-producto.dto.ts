import { IsNumber, IsNotEmpty, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrdenProductoDto {
  @ApiProperty({ description: 'ID del producto', example: 1 })
  @IsNumber({}, { message: 'El idProducto debe ser un numero' })
  @IsNotEmpty({ message: 'El idProducto es requerido' })
  idProducto: number;

  @ApiProperty({ description: 'ID de la orden', example: 1 })
  @IsNumber({}, { message: 'El idOrden debe ser un numero' })
  @IsNotEmpty({ message: 'El idOrden es requerido' })
  idOrden: number;

  @ApiProperty({ description: 'Cantidad del producto', example: 2 })
  @IsInt({ message: 'La cantidad debe ser un numero entero' })
  @Min(1, { message: 'La cantidad debe ser mayor o igual a 1' })
  @IsNotEmpty({ message: 'La cantidad es requerida' })
  cantidad: number;

  @ApiProperty({ description: 'Precio unitario del producto', example: 1299.99 })
  @IsNumber({}, { message: 'El precio unitario debe ser un numero' })
  @Min(0, { message: 'El precio unitario debe ser mayor o igual a 0' })
  @IsNotEmpty({ message: 'El precio unitario es requerido' })
  precioUnitario: number;
}
