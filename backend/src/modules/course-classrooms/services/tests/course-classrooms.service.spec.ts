import { Test, TestingModule } from '@nestjs/testing';
import { CourseClassroomsService } from '../course-classrooms.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CenterDepartmentsService } from 'src/modules/centers/services/center-departments.service';
import { PositionsService } from 'src/modules/teachers-config/services/positions.service';
import { TeacherDepartmentPositionService } from 'src/modules/teachers/services/teacher-department-position.service';
import { AcademicPeriodsService } from 'src/modules/teaching-assignment/services/academic-periods.service';
import { TeachersService } from 'src/modules/teachers/services/teachers.service';
import { DepartmentsService } from 'src/modules/centers/services/departments.service';
import { RolesService } from 'src/modules/users/services/roles.service';
import { UsersService } from 'src/modules/users/services/users.service';
import { MailService } from 'src/modules/mail/services/mail.service';
import { mockMailService } from 'src/modules/mail/services/tests/mail.service.spec';

describe('CourseClassroomsService', () => {
  let service: CourseClassroomsService;
  let teacherDepartmentPositionService: TeacherDepartmentPositionService;

  const mockPrismaService = {
    courseClassroom: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseClassroomsService,
        AcademicPeriodsService,
        TeachersService,
        TeacherDepartmentPositionService,
        PositionsService,
        CenterDepartmentsService,
        DepartmentsService,
        UsersService,
        RolesService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: MailService, useValue: mockMailService },
      ],
    }).compile();

    service = module.get<CourseClassroomsService>(CourseClassroomsService);
    teacherDepartmentPositionService =
      module.get<TeacherDepartmentPositionService>(
        TeacherDepartmentPositionService,
      );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('normalizes days and section when creating', async () => {
    mockPrismaService.courseClassroom.create.mockImplementation(({ data }) =>
      Promise.resolve(data),
    );

    await service.create({
      days: 'ViLu',
      section: '8:00-9:30',
    } as any);

    expect(mockPrismaService.courseClassroom.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        days: 'LuVi',
        section: '08:00 - 09:30',
      }) as unknown as { days: string; section: string },
    });
  });

  it('normalizes only provided schedule fields when updating', async () => {
    mockPrismaService.courseClassroom.update.mockImplementation(({ data }) =>
      Promise.resolve(data),
    );

    await service.update('course-classroom-id', { days: 'MiLu' } as any);

    expect(mockPrismaService.courseClassroom.update).toHaveBeenCalledWith({
      where: { id: 'course-classroom-id' },
      data: { days: 'LuMi' },
    });
  });

  it('rejects a single-hour legacy section without persisting it', async () => {
    await expect(
      service.create({ days: 'Lu', section: '08:00' } as any),
    ).rejects.toThrow('inicio y fin');
    expect(mockPrismaService.courseClassroom.create).not.toHaveBeenCalled();
  });

  it('uses the real department head as coordinator for authority views', async () => {
    mockPrismaService.courseClassroom.findMany.mockResolvedValue([
      {
        id: 'cc-1',
        days: 'Lu',
        section: '08:00 - 09:00',
        course: {
          name: 'Matemáticas',
          code: 'MM-101',
          uvs: 4,
          department: { name: 'Ciencias' },
        },
        classroom: { name: 'A-1' },
        teachingSession: {
          assignmentReport: {
            centerDepartment: {
              id: 'cd-1',
              centerId: 'c-1',
              departmentId: 'd-1',
              center: { name: 'Centro' },
              department: { name: 'Ciencias' },
            },
            teacher: {
              id: 't-1',
              userId: 'u-1',
              user: { code: 'DOC-1', name: 'Docente Uno' },
            },
          },
        },
      },
    ]);

    const findHeadSpy = jest
      .spyOn(
        teacherDepartmentPositionService,
        'findDepartmentHeadByCenterDepartmentId',
      )
      .mockResolvedValue({
        teacher: { user: { name: 'Coordinadora Real' } },
      } as any);

    const result = await service.findAllByAuthorityAndPeriodId(
      'cd-1',
      'period-1',
    );

    expect(findHeadSpy).toHaveBeenCalledWith('cd-1');
    expect(result[0].centerDepartment.coordinator.name).toBe(
      'Coordinadora Real',
    );
  });

  it('falls back to N/A when the center-department has no active head', async () => {
    mockPrismaService.courseClassroom.findMany.mockResolvedValue([
      {
        id: 'cc-1',
        days: 'Lu',
        section: '08:00 - 09:00',
        course: {
          name: 'Matemáticas',
          code: 'MM-101',
          uvs: 4,
          department: { name: 'Ciencias' },
        },
        classroom: { name: 'A-1' },
        teachingSession: {
          assignmentReport: {
            centerDepartment: {
              id: 'cd-1',
              centerId: 'c-1',
              departmentId: 'd-1',
              center: { name: 'Centro' },
              department: { name: 'Ciencias' },
            },
            teacher: {
              id: 't-1',
              userId: 'u-1',
              user: { code: 'DOC-1', name: 'Docente Uno' },
            },
          },
        },
      },
    ]);

    jest
      .spyOn(
        teacherDepartmentPositionService,
        'findDepartmentHeadByCenterDepartmentId',
      )
      .mockResolvedValue(null);

    const result = await service.findAllByAuthorityAndPeriodId(
      'cd-1',
      'period-1',
    );

    expect(result[0].centerDepartment.coordinator.name).toBe('N/A');
  });
});
