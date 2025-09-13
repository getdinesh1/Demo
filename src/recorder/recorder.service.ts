import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UploadTestDto } from './dto/upload-test.dto';
import { User } from '@prisma/client';

@Injectable()
export class RecorderService {
  constructor(private readonly prisma: PrismaService) {}

  async createTest(uploadTestDto: UploadTestDto, user: User) {
    const { name, steps } = uploadTestDto;

    // For the MVP, we'll find or create a default project for the user's organization.
    let project = await this.prisma.project.findFirst({
      where: {
        organizationId: user.organizationId,
        name: 'Default Project',
      },
    });

    if (!project) {
      project = await this.prisma.project.create({
        data: {
          name: 'Default Project',
          organizationId: user.organizationId,
        },
      });
    }

    const test = await this.prisma.test.create({
      data: {
        name,
        steps,
        projectId: project.id,
      },
    });

    return test;
  }
}
