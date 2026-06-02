import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Orden } from '../../ordenes/entities/orden.entity';
import { Producto } from '../../productos/entities/producto.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('orden_producto')
export class OrdenProducto {
  @ApiProperty({ description: 'ID unico de la relacion orden-producto', example: 1 })
  @PrimaryGeneratedColumn({ name: 'id_orden_producto' })
  idOrdenProducto: number;

  @ApiProperty({ description: 'ID del producto', example: 1 })
  @Column({ name: 'id_producto' })
  idProducto: number;

  @ApiProperty({ description: 'ID de la orden', example: 1 })
  @Column({ name: 'id_orden' })
  idOrden: number;

  @ApiProperty({ description: 'Cantidad del producto en la orden', example: 2 })
  @Column()
  cantidad: number;

  @ApiProperty({ description: 'Precio unitario del producto en la orden', example: 1299.99 })
  @Column({ name: 'precio_unitario', type: 'decimal', precision: 10, scale: 2 })
  precioUnitario: number;

  @ApiProperty({ description: 'Fecha de creacion' })
  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;

  @ApiProperty({ description: 'Fecha de ultima actualizacion' })
  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn: Date;

  @ApiProperty({ description: 'Fecha de eliminacion logica' })
  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn: Date;

  @ApiProperty({ description: 'Orden asociada', type: () => Orden })
  @ManyToOne(() => Orden, (orden) => orden.ordenProductos)
  @JoinColumn({ name: 'id_orden' })
  orden: Orden;

  @ApiProperty({ description: 'Producto asociado', type: () => Producto })
  @ManyToOne(() => Producto, (producto) => producto.ordenProductos)
  @JoinColumn({ name: 'id_producto' })
  producto: Producto;
}
