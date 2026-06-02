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
import { OrdenesService } from './ordenes.service';
import { Orden } from './entities/orden.entity';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';

@ApiTags('Ordenes')
@Controller('ordenes')
export class OrdenesController {
  constructor(private readonly ordenesService: OrdenesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las ordenes' })
  @ApiResponse({ status: 200, description: 'Lista de ordenes', type: [Orden] })
  findAll(): Promise<Orden[]> {
    return this.ordenesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una orden por ID con todos sus productos' })
  @ApiParam({ name: 'id', description: 'ID de la orden', example: 1 })
  @ApiResponse({ status: 200, description: 'Orden encontrada con sus productos', type: Orden })
  @ApiResponse({ status: 404, description: 'Orden no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Orden> {
    return this.ordenesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear una nueva orden asociada a un cliente existente' })
  @ApiBody({ type: CreateOrdenDto })
  @ApiResponse({ status: 201, description: 'Orden creada exitosamente', type: Orden })
  @ApiResponse({ status: 400, description: 'Datos de entrada invalidos' })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createOrdenDto: CreateOrdenDto): Promise<Orden> {
    return this.ordenesService.create(createOrdenDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar el estado de una orden' })
  @ApiParam({ name: 'id', description: 'ID de la orden', example: 1 })
  @ApiBody({ type: UpdateOrdenDto })
  @ApiResponse({ status: 200, description: 'Orden actualizada', type: Orden })
  @ApiResponse({ status: 404, description: 'Orden no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOrdenDto: UpdateOrdenDto,
  ): Promise<Orden> {
    return this.ordenesService.update(id, updateOrdenDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una orden (eliminacion logica)' })
  @ApiParam({ name: 'id', description: 'ID de la orden', example: 1 })
  @ApiResponse({ status: 204, description: 'Orden eliminada' })
  @ApiResponse({ status: 404, description: 'Orden no encontrada' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.ordenesService.remove(id);
  }
}
