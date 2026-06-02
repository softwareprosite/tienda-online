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
import { CategoriasService } from './categorias.service';
import { Categoria } from './entities/categoria.entity';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';

@ApiTags('Categorias')
@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las categorias' })
  @ApiResponse({ status: 200, description: 'Lista de categorias', type: [Categoria] })
  findAll(): Promise<Categoria[]> {
    return this.categoriasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una categoria por ID (incluye productos)' })
  @ApiParam({ name: 'id', description: 'ID de la categoria', example: 1 })
  @ApiResponse({ status: 200, description: 'Categoria encontrada con sus productos', type: Categoria })
  @ApiResponse({ status: 404, description: 'Categoria no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
    return this.categoriasService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva categoria' })
  @ApiBody({ type: CreateCategoriaDto })
  @ApiResponse({ status: 201, description: 'Categoria creada exitosamente', type: Categoria })
  @ApiResponse({ status: 400, description: 'Datos de entrada invalidos' })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createCategoriaDto: CreateCategoriaDto): Promise<Categoria> {
    return this.categoriasService.create(createCategoriaDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una categoria' })
  @ApiParam({ name: 'id', description: 'ID de la categoria', example: 1 })
  @ApiBody({ type: UpdateCategoriaDto })
  @ApiResponse({ status: 200, description: 'Categoria actualizada', type: Categoria })
  @ApiResponse({ status: 404, description: 'Categoria no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoriaDto: UpdateCategoriaDto,
  ): Promise<Categoria> {
    return this.categoriasService.update(id, updateCategoriaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una categoria (eliminacion logica)' })
  @ApiParam({ name: 'id', description: 'ID de la categoria', example: 1 })
  @ApiResponse({ status: 204, description: 'Categoria eliminada' })
  @ApiResponse({ status: 404, description: 'Categoria no encontrada' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.categoriasService.remove(id);
  }
}
