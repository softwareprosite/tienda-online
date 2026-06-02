import { IsNumber, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrdenDto {
  @ApiProperty({ description: 'ID del cliente', example: 1 })
  @IsNumber({}, { message: 'El idCliente debe ser un numero' })
  @IsNotEmpty({ message: 'El idCliente es requerido' })
  idCliente: number;

  @ApiProperty({ description: 'Estado de la orden', example: 'PENDIENTE' })
  @IsString()
  @IsNotEmpty({ message: 'El estado es requerido' })
  estado: string;

  @ApiProperty({ description: 'Total de la orden', example: 2599.98 })
  @IsNumber({}, { message: 'El total debe ser un numero' })
  @IsNotEmpty({ message: 'El total es requerido' })
  total: number;
}
