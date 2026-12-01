/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Test, TestingModule } from '@nestjs/testing';
import { MailService } from '../mail.service';
import { MailerService } from '@nestjs-modules/mailer';

export const mockMailService = {
  sendMail: jest.fn().mockResolvedValue({}),
  sendResetPassword: jest.fn().mockResolvedValue({}),
  sendTemporaryPassword: jest.fn().mockResolvedValue({}),
  sendTeacherInvite: jest.fn().mockResolvedValue(undefined),
};

export const mockMailerService = {
  sendMail: jest.fn().mockResolvedValue({}),
  verifyAllTransporters: jest.fn().mockResolvedValue(true),
};

describe('MailService', () => {
  let service: MailService;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MailService,
        { provide: MailerService, useValue: mockMailerService },
      ],
    }).compile();

    service = module.get<MailService>(MailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('uses SGOA UNAH as sender and attaches the inline logo', async () => {
    await service.sendResetPassword(
      'user@example.com',
      'reset-token',
      'Ana López',
    );

    expect(mockMailerService.sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: expect.stringMatching(/^SGOA UNAH </),
        subject: 'Restablece tu contraseña · SGOA UNAH',
        headers: { 'Content-Language': 'es' },
        attachments: expect.arrayContaining([
          expect.objectContaining({
            cid: 'sgoa-unah-logo',
            contentDisposition: 'inline',
          }),
        ]),
      }),
    );
  });

  it('sends the temporary password with branding and inline logo', async () => {
    await service.sendTemporaryPassword(
      'user@example.com',
      'Temp-Password-1',
      'Carlos Su',
    );

    expect(mockMailerService.sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: expect.stringMatching(/^SGOA UNAH </),
        subject: 'Tu acceso a SGOA UNAH · Contraseña temporal',
        attachments: expect.arrayContaining([
          expect.objectContaining({ cid: 'sgoa-unah-logo' }),
        ]),
      }),
    );
  });

  it('does not attach the logo to plain text notifications', async () => {
    await service.sendMail({ to: 'user@example.com' });

    expect(mockMailerService.sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        attachments: undefined,
        text: 'Notificación automática de SGOA UNAH.',
      }),
    );
  });
});
