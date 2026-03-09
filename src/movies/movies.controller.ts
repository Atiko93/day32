import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';



@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}


  @Post()
  create(@Body() dto: CreateMovieDto) {
    return this.moviesService.create(dto);
  }


  @Get()
  findAll(@Query('year') year?: string, @Query('title') title?: string) {
    return this.moviesService.findAll(year ? Number(year) : undefined, title);
  }

  @Get(':id/reviews')
  findOneWithReviews(@Param('id') id: string) {
    return this.moviesService.findOneWithReviews(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.moviesService.findOne(id);
  }


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.moviesService.remove(id);
  }
}