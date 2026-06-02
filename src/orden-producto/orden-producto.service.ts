import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenProducto } from './entities/orden-producto.entity';
import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';

@Injectable()
export class OrdenProductoService {
  constructor(
    @InjectRepository(OrdenProducto)
    private readonly ordenProductoRepository: Repository<OrdenProducto>,
  ) {}

  async findAll(): Promise<OrdenProducto[]> {
    return this.ordenProductoRepository.find({
      relations: ['orden', 'producto'],
    });
  }

  async findOne(id: number): Promise<OrdenProducto> {
    const ordenProducto = await this.ordenProductoRepository.findOne({
      where: { idOrdenProducto: id },
      relations: ['orden', 'producto'],
    });
    if (!ordenProducto) {
      throw new NotFoundException(`Orden-Producto con ID ${id} no encontrado`);
    }
    return ordenProducto;
  }

  async create(createOrdenProductoDto: CreateOrdenProductoDto): Promise<OrdenProducto> {
    const ordenProducto = this.ordenProductoRepository.create(createOrdenProductoDto);
    return this.ordenProductoRepository.save(ordenProducto);
  }

  async update(id: number, updateOrdenProductoDto: UpdateOrdenProductoDto): Promise<OrdenProducto> {
    const ordenProducto = await this.findOne(id);
    Object.assign(ordenProducto, updateOrdenProductoDto);
    return this.ordenProductoRepository.save(ordenProducto);
  }

  async remove(id: number, productId: number): Promise<void> {
    const ordenProducto = await this.ordenProductoRepository.findOne({
      where: { idOrdenProducto: id, idProducto: productId },
    });
    if (!ordenProducto) {
      throw new NotFoundException(`Relacion Orden-Producto con ID ${id} y Producto ID ${productId} no encontrada`);
    }
    await this.ordenProductoRepository.softRemove(ordenProducto);
  }
}
