import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({ example: 'Christopher Nolan' })
  @IsString()
  @IsNotEmpty()
  director: string;

  @ApiProperty({ example: 'Inception' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 2010 })
  @IsInt()
  @Min(1888)
  releaseYear: number;

  @ApiProperty({ example: 'Ficção Científica' })
  @IsString()
  @IsNotEmpty()
  genre: string;
}
