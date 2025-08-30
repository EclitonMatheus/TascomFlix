import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { ParseObjectIdPipe } from '../common/pipes/pipes/parse-objectid.pipe';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';


@ApiTags('movies')
@Controller('movies')
export class MoviesController {
constructor(private readonly moviesService: MoviesService) {}


@Post()
@ApiOperation({ summary: 'Criar um filme' })
@ApiResponse({ status: 201, description: 'Filme criado.' })
@ApiResponse({ status: 409, description: 'Nome do filme já existente.' })
create(@Body() dto: CreateMovieDto) {
return this.moviesService.create(dto);
}


@Get()
@ApiOperation({ summary: 'Listar todos os filmes' })
findAll() {
return this.moviesService.findAll();
}


@Get(':id')
@ApiOperation({ summary: 'Buscar filme por ID' })
findOne(@Param('id', new ParseObjectIdPipe()) id: string) {
return this.moviesService.findOne(id);
}


@Patch(':id')
@ApiOperation({ summary: 'Atualizar um filme' })
@ApiResponse({ status: 409, description: 'Nome do filme já existente.' })
update(
@Param('id', new ParseObjectIdPipe()) id: string,
@Body() dto: UpdateMovieDto,
) {
return this.moviesService.update(id, dto);
}


@Delete(':id')
@ApiOperation({ summary: 'Deletar um filme' })
remove(@Param('id', new ParseObjectIdPipe()) id: string) {
return this.moviesService.remove(id);
}
}