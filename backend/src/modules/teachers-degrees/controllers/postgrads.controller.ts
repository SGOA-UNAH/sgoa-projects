import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreatePostgradDto } from '../dto/create-postgrad.dto';
import { UpdatePostgradDto } from '../dto/update-postgrad.dto';
import { PostgradsService } from '../services/postgrads.service';
import {
  ApiCommonResponses,
  LookupSource,
  RequirePermission,
  ResponseMessage,
} from 'src/common/decorators';
import { ValidateIdPipe } from 'src/common/pipes';

@Controller('postgrads')
export class PostgradsController {
  constructor(private readonly postgradsService: PostgradsService) {}

  @Post()
  @RequirePermission('create', 'degrees')
  @HttpCode(HttpStatus.CREATED)
  @ResponseMessage('Se ha creado un posgrado.')
  @ApiCommonResponses({
    summary: 'Crear un posgrado',
    createdDescription: 'Posgrado creado exitosamente.',
    badRequestDescription: 'Datos inválidos para crear posgrado.',
    internalErrorDescription: 'Error interno al crear posgrado.',
  })
  create(@Body() createPostgradDto: CreatePostgradDto) {
    return this.postgradsService.create(createPostgradDto);
  }

  @Get()
  @RequirePermission('read', 'degrees')
  @LookupSource()
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Listado de posgrados obtenidos correctamente.')
  // @ApiPagination({
  //   summary: 'Obtener todos los posgrados',
  //   description: 'Devuelve una lista paginada de todos los posgrados.',
  // })
  @ApiCommonResponses({
    summary: 'Obtener todos los posgrados',
    okDescription: 'Listado de posgrados obtenido correctamente.',
    badRequestDescription: 'Solicitud inválida al obtener posgrados.',
    internalErrorDescription: 'Error interno al obtener posgrados.',
    notFoundDescription: 'No se encontraron posgrados.',
  })
  findAll() {
    // query: QueryPaginationDto
    return this.postgradsService.findAll();
  }

  @Get('array')
  @RequirePermission('read', 'degrees')
  @LookupSource()
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Listado de posgrados en array.')
  findAllArray() {
    return this.postgradsService.findAllArray();
  }

  @Get(':id')
  @RequirePermission('read', 'degrees')
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Posgrado obtenido correctamente.')
  @ApiCommonResponses({
    summary: 'Obtener posgrado por ID',
    okDescription: 'Posgrado obtenido correctamente.',
    badRequestDescription: 'ID inválido para obtener posgrado.',
    internalErrorDescription: 'Error interno al obtener posgrado.',
    notFoundDescription: 'No se encontró el posgrado solicitado.',
  })
  findOne(@Param('id', ValidateIdPipe) id: string) {
    return this.postgradsService.findOne(id);
  }

  @Patch(':id')
  @RequirePermission('update', 'degrees')
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Posgrado actualizado correctamente.')
  @ApiCommonResponses({
    summary: 'Actualizar posgrado por ID',
    okDescription: 'Posgrado actualizado correctamente.',
    badRequestDescription: 'Datos inválidos para actualizar posgrado.',
    internalErrorDescription: 'Error interno al actualizar posgrado.',
    notFoundDescription: 'No se encontró el posgrado a actualizar.',
  })
  update(
    @Param('id', ValidateIdPipe) id: string,
    @Body() updatePostgradDto: UpdatePostgradDto,
  ) {
    return this.postgradsService.update(id, updatePostgradDto);
  }

  @Delete(':id')
  @RequirePermission('delete', 'degrees')
  @HttpCode(HttpStatus.OK)
  @ResponseMessage('Posgrado eliminado correctamente.')
  @ApiCommonResponses({
    summary: 'Eliminar posgrado por ID',
    okDescription: 'Posgrado eliminado correctamente.',
    badRequestDescription: 'ID inválido para eliminar posgrado.',
    internalErrorDescription: 'Error interno al eliminar posgrado.',
    notFoundDescription: 'No se encontró el posgrado a eliminar.',
  })
  remove(@Param('id', ValidateIdPipe) id: string) {
    return this.postgradsService.remove(id);
  }
}
