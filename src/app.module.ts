import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { MoviesModule } from './movies/movies.module';

@Module({
  imports: [
    // Carrega variáveis de ambiente do arquivo .env
    ConfigModule.forRoot({ isGlobal: true }),

    // Conecta ao MongoDB usando a URI do .env
    MongooseModule.forRoot(process.env.MONGODB_URI ?? ''),

    // Nosso módulo de filmes
    MoviesModule,
  ],
})
export class AppModule {}
