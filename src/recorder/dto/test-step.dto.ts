import { IsString, IsNotEmpty, IsOptional, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class TestStepDto {
  @ApiProperty({ example: 'click', description: 'The type of the action (e.g., "click", "fill").' })
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty({ required: false, example: 'https://example.com', description: 'The URL for "navigate" steps.' })
  @IsString()
  @IsOptional()
  url?: string;

  @ApiProperty({ required: false, example: ['#submit-button', '[data-testid=submit]'], description: 'An ordered list of CSS selectors to try.' })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  selectorCandidates?: string[];

  @ApiProperty({ required: false, example: 'hello@world.com', description: 'The value for "fill" steps.' })
  @IsString()
  @IsOptional()
  value?: string;
}
