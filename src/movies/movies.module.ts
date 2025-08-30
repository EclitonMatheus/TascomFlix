import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MoviesService } from './movies.service';
import { MoviesController } from './movies.controller';
import { Movie, MovieSchema } from './schemas/movie.schema';

@Module({
  imports: [
    // Registra o schema de filmes no Mongoose
    MongooseModule.forFeature([{ name: Movie.name, schema: MovieSchema }]),
  ],
  controllers: [MoviesController], // Controller que gerencia as rotas
  providers: [MoviesService],      // Service com a lógica de negócio
})
export class MoviesModule {}
