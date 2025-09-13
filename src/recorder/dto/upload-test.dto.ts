import { IsString, IsNotEmpty, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { TestStepDto } from './test-step.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UploadTestDto {
  @ApiProperty({ example: 'Successful Login Flow', description: 'The name of the test.' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ type: () => [TestStepDto], description: 'The array of steps that make up the test.' })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TestStepDto)
  steps: TestStepDto[];
}
