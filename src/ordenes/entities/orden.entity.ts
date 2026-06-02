import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Cliente } from '../../clientes/entities/cliente.entity';
import { OrdenProducto } from '../../orden-producto/entities/orden-producto.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('ordenes')
export class Orden {
  @ApiProperty({ description: 'ID unico de la orden', example: 1 })
  @PrimaryGeneratedColumn()
  idOrden: number;

  @ApiProperty({ description: 'ID del cliente', example: 1 })
  @Column({ name: 'id_cliente' })
  idCliente: number;

  @ApiProperty({ description: 'Estado de la orden', example: 'PENDIENTE' })
  @Column()
  estado: string;

  @ApiProperty({ description: 'Total de la orden', example: 2599.98 })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  @ApiProperty({ description: 'Fecha de creacion' })
  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;

  @ApiProperty({ description: 'Fecha de ultima actualizacion' })
  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn: Date;

  @ApiProperty({ description: 'Fecha de eliminacion logica' })
  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn: Date;

  @ApiProperty({ description: 'Cliente que realizo la orden', type: () => Cliente })
  @ManyToOne(() => Cliente, (cliente) => cliente.ordenes)
  @JoinColumn({ name: 'id_cliente' })
  cliente: Cliente;

  @ApiProperty({ description: 'Productos incluidos en la orden', type: () => [OrdenProducto] })
  @OneToMany(() => OrdenProducto, (ordenProducto) => ordenProducto.orden)
  ordenProductos: OrdenProducto[];
}
