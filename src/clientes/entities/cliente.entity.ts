import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Orden } from '../../ordenes/entities/orden.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('clientes')
export class Cliente {
  @ApiProperty({ description: 'ID unico del cliente', example: 1 })
  @PrimaryGeneratedColumn()
  idCliente: number;

  @ApiProperty({ description: 'Nombres del cliente', example: 'Juan Carlos' })
  @Column()
  nombres: string;

  @ApiProperty({ description: 'Apellido paterno', example: 'Perez' })
  @Column()
  paterno: string;

  @ApiProperty({ description: 'Apellido materno', example: 'Garcia' })
  @Column()
  materno: string;

  @ApiProperty({ description: 'Correo electronico', example: 'juan.perez@email.com' })
  @Column({ unique: true })
  email: string;

  @ApiProperty({ description: 'Fecha de creacion' })
  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;

  @ApiProperty({ description: 'Fecha de ultima actualizacion' })
  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn: Date;

  @ApiProperty({ description: 'Fecha de eliminacion logica' })
  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn: Date;

  @ApiProperty({ description: 'Ordenes asociadas al cliente', type: () => [Orden] })
  @OneToMany(() => Orden, (orden) => orden.cliente)
  ordenes: Orden[];
}
