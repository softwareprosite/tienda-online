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
import { Categoria } from '../../categorias/entities/categoria.entity';
import { OrdenProducto } from '../../orden-producto/entities/orden-producto.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('productos')
export class Producto {
  @ApiProperty({ description: 'ID unico del producto', example: 1 })
  @PrimaryGeneratedColumn()
  idProducto: number;

  @ApiProperty({ description: 'ID de la categoria', example: 1 })
  @Column({ name: 'id_categoria' })
  idCategoria: number;

  @ApiProperty({ description: 'Nombre del producto', example: 'Laptop Dell XPS 13' })
  @Column()
  nombre: string;

  @ApiProperty({ description: 'Descripcion del producto', example: 'Laptop ultradelgada con procesador Intel i7' })
  @Column()
  descripcion: string;

  @ApiProperty({ description: 'Precio del producto', example: 1299.99 })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @ApiProperty({ description: 'Cantidad en stock', example: 50 })
  @Column()
  stock: number;

  @ApiProperty({ description: 'Fecha de creacion' })
  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;

  @ApiProperty({ description: 'Fecha de ultima actualizacion' })
  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn: Date;

  @ApiProperty({ description: 'Fecha de eliminacion logica' })
  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn: Date;

  @ApiProperty({ description: 'Categoria a la que pertenece el producto', type: () => Categoria })
  @ManyToOne(() => Categoria, (categoria) => categoria.productos)
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @ApiProperty({ description: 'Relaciones orden-producto', type: () => [OrdenProducto] })
  @OneToMany(() => OrdenProducto, (ordenProducto) => ordenProducto.producto)
  ordenProductos: OrdenProducto[];
}
