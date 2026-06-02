import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Producto } from '../../productos/entities/producto.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('categorias')
export class Categoria {
  @ApiProperty({ description: 'ID unico de la categoria', example: 1 })
  @PrimaryGeneratedColumn()
  idCategoria: number;

  @ApiProperty({ description: 'Nombre de la categoria', example: 'Electronica' })
  @Column()
  nombre: string;

  @ApiProperty({ description: 'Descripcion de la categoria', example: 'Productos electronicos y gadgets' })
  @Column()
  descripcion: string;

  @ApiProperty({ description: 'Fecha de creacion' })
  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;

  @ApiProperty({ description: 'Fecha de ultima actualizacion' })
  @UpdateDateColumn({ name: 'actualizado_en' })
  actualizadoEn: Date;

  @ApiProperty({ description: 'Fecha de eliminacion logica' })
  @DeleteDateColumn({ name: 'eliminado_en' })
  eliminadoEn: Date;

  @ApiProperty({ description: 'Productos asociados a la categoria', type: () => [Producto] })
  @OneToMany(() => Producto, (producto) => producto.categoria)
  productos: Producto[];
}
