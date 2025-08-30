import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Movie, MovieDocument } from './schemas/movie.schema';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';


@Injectable()
export class MoviesService {
constructor(@InjectModel(Movie.name) private movieModel: Model<MovieDocument>) {}


async create(dto: CreateMovieDto): Promise<Movie> {
try {
const created = new this.movieModel(dto);
return await created.save();
} catch (err: any) {
// Erro "Duplicate key" do Mongo/Mongoose (e11000) => nome do filme já existe
if (err?.code === 11000) {
throw new ConflictException('Já existe um filme com esse nome.');
}
throw err;
}
}


async findAll(): Promise<Movie[]> {
return this.movieModel.find().sort({ createdAt: -1 }).exec();
}


async findOne(id: string): Promise<Movie> {
const movie = await this.movieModel.findById(id).exec();
if (!movie) throw new NotFoundException('Filme não encontrado.');
return movie;
}


async update(id: string, dto: UpdateMovieDto): Promise<Movie> {
try {
const updated = await this.movieModel
.findByIdAndUpdate(id, dto, { new: true, runValidators: true })
.exec();
if (!updated) throw new NotFoundException('Filme não encontrado.');
return updated;
} catch (err: any) {
if (err?.code === 11000) {
throw new ConflictException('Já existe um filme com esse nome.');
}
throw err;
}
}


async remove(id: string): Promise<void> {
const res = await this.movieModel.findByIdAndDelete(id).exec();
if (!res) throw new NotFoundException('Filme não encontrado.');
}
}