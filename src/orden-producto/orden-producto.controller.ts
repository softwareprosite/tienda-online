import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { OrdenProductoService } from './orden-producto.service';
import { OrdenProducto } from './entities/orden-producto.entity';
import { CreateOrdenProductoDto } from './dto/create-orden-producto.dto';
import { UpdateOrdenProductoDto } from './dto/update-orden-producto.dto';

@ApiTags('Orden-Producto')
@Controller('orden-producto')
export class OrdenProductoController {
  constructor(private readonly ordenProductoService: OrdenProductoService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las relaciones orden-producto' })
  @ApiResponse({ status: 200, description: 'Lista de orden-producto', type: [OrdenProducto] })
  findAll(): Promise<OrdenProducto[]> {
    return this.ordenProductoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una relacion orden-producto por ID' })
  @ApiParam({ name: 'id', description: 'ID de la relacion orden-producto', example: 1 })
  @ApiResponse({ status: 200, description: 'Relacion encontrada', type: OrdenProducto })
  @ApiResponse({ status: 404, description: 'Relacion no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<OrdenProducto> {
    return this.ordenProductoService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva relacion orden-producto' })
  @ApiBody({ type: CreateOrdenProductoDto })
  @ApiResponse({ status: 201, description: 'Relacion creada exitosamente', type: OrdenProducto })
  @ApiResponse({ status: 400, description: 'Datos de entrada invalidos' })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createOrdenProductoDto: CreateOrdenProductoDto): Promise<OrdenProducto> {
    return this.ordenProductoService.create(createOrdenProductoDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar cantidad o precio unitario de una relacion orden-producto' })
  @ApiParam({ name: 'id', description: 'ID de la relacion orden-producto', example: 1 })
  @ApiBody({ type: UpdateOrdenProductoDto })
  @ApiResponse({ status: 200, description: 'Relacion actualizada', type: OrdenProducto })
  @ApiResponse({ status: 404, description: 'Relacion no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrdenProductoDto: UpdateOrdenProductoDto,
  ): Promise<OrdenProducto> {
    return this.ordenProductoService.update(id, updateOrdenProductoDto);
  }

  @Delete(':id/productos/:productId')
  @ApiOperation({ summary: 'Quitar un producto de una orden' })
  @ApiParam({ name: 'id', description: 'ID de la relacion orden-producto', example: 1 })
  @ApiParam({ name: 'productId', description: 'ID del producto', example: 1 })
  @ApiResponse({ status: 204, description: 'Producto quitado de la orden' })
  @ApiResponse({ status: 404, description: 'Relacion no encontrada' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Param('productId', ParseIntPipe) productId: number,
  ): Promise<void> {
    return this.ordenProductoService.remove(id, productId);
  }
}
