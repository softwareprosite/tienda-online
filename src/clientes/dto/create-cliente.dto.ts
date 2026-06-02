import { IsString, IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateClienteDto {
  @ApiProperty({ description: 'Nombres del cliente', example: 'Juan Carlos' })
  @IsString()
  @IsNotEmpty({ message: 'Los nombres son requeridos' })
  nombres: string;

  @ApiProperty({ description: 'Apellido paterno', example: 'Perez' })
  @IsString()
  @IsNotEmpty({ message: 'El apellido paterno es requerido' })
  paterno: string;

  @ApiProperty({ description: 'Apellido materno', example: 'Garcia' })
  @IsString()
  @IsNotEmpty({ message: 'El apellido materno es requerido' })
  materno: string;

  @ApiProperty({ description: 'Correo electronico', example: 'juan.perez@email.com' })
  @IsEmail({}, { message: 'El email debe ser valido' })
  @IsNotEmpty({ message: 'El email es requerido' })
  email: string;
}
