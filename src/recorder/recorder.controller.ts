import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RecorderService } from './recorder.service';
import { UploadTestDto } from './dto/upload-test.dto';
import { GetUser } from '../auth/get-user.decorator';
import { User } from '@prisma/client';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('recorder')
@ApiBearerAuth()
@Controller('api/recorder')
@UseGuards(AuthGuard('jwt'))
export class RecorderController {
  constructor(private readonly recorderService: RecorderService) {}

  @Post('upload')
  @ApiOperation({ summary: 'Upload a new test recorded by the extension' })
  @ApiResponse({ status: 201, description: 'Test successfully created.' })
  @ApiResponse({ status: 401, description: 'Unauthorized. A valid JWT is required.' })
  async uploadTest(
    @Body() uploadTestDto: UploadTestDto,
    @GetUser() user: User,
  ) {
    return this.recorderService.createTest(uploadTestDto, user);
  }
}
