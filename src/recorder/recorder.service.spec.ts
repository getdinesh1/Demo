import { Test, TestingModule } from '@nestjs/testing';
import { RecorderService } from './recorder.service';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';

const mockPrismaService = {
  project: {
    findFirst: jest.fn(),
    create: jest.fn(),
  },
  test: {
    create: jest.fn(),
  },
};

describe('RecorderService', () => {
  let service: RecorderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RecorderService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<RecorderService>(RecorderService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createTest', () => {
    const user = { id: 'user-1', organizationId: 'org-1' } as User;
    const uploadTestDto = {
      name: 'My Test',
      steps: [{ type: 'navigate', url: 'https://example.com' }],
    };
    const project = { id: 'project-1', name: 'Default Project', organizationId: 'org-1' };
    const test = { id: 'test-1', name: 'My Test', projectId: project.id };

    it('should create a test in an existing default project', async () => {
      mockPrismaService.project.findFirst.mockResolvedValue(project);
      mockPrismaService.test.create.mockResolvedValue(test);

      const result = await service.createTest(uploadTestDto, user);

      expect(mockPrismaService.project.findFirst).toHaveBeenCalledWith({
        where: { organizationId: user.organizationId, name: 'Default Project' },
      });
      expect(mockPrismaService.project.create).not.toHaveBeenCalled();
      expect(mockPrismaService.test.create).toHaveBeenCalledWith({
        data: {
          name: uploadTestDto.name,
          steps: uploadTestDto.steps,
          projectId: project.id,
        },
      });
      expect(result).toEqual(test);
    });

    it('should create a new default project if one does not exist', async () => {
      mockPrismaService.project.findFirst.mockResolvedValue(null);
      mockPrismaService.project.create.mockResolvedValue(project);
      mockPrismaService.test.create.mockResolvedValue(test);

      const result = await service.createTest(uploadTestDto, user);

      expect(mockPrismaService.project.findFirst).toHaveBeenCalledWith({
        where: { organizationId: user.organizationId, name: 'Default Project' },
      });
      expect(mockPrismaService.project.create).toHaveBeenCalledWith({
        data: {
          name: 'Default Project',
          organizationId: user.organizationId,
        },
      });
      expect(mockPrismaService.test.create).toHaveBeenCalledWith({
        data: {
          name: uploadTestDto.name,
          steps: uploadTestDto.steps,
          projectId: project.id,
        },
      });
      expect(result).toEqual(test);
    });
  });
});
