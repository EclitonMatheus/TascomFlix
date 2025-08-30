import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';


export type MovieDocument = HydratedDocument<Movie>;


@Schema({ timestamps: true })
export class Movie {
@Prop({ required: true, trim: true })
director: string;


@Prop({ required: true, unique: true, trim: true })
name: string; // Nome do Filme (único)


@Prop({ required: true, min: 1888 })
releaseYear: number; // Ano de Lançamento


@Prop({ required: true, trim: true })
genre: string; // Gênero
}


export const MovieSchema = SchemaFactory.createForClass(Movie);