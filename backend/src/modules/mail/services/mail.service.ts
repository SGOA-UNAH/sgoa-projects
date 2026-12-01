import { Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { SentMessageInfo } from 'nodemailer';
import {
  SGOA_BRAND_NAME,
  SGOA_LOGO_BASE64,
  SGOA_LOGO_CID,
  TEMPLATE_RESET_PASSWORD,
  TEMPLATE_RESET_PASSWORD_TEXT,
  TEMPLATE_TEMP_PASSWORD,
  TEMPLATE_TEMP_PASSWORD_TEXT,
} from '../constants';
import { envs } from 'src/config';

const logger = new Logger('MailService');

interface ISendMail {
  to: string;
  message?: string;
  subject?: string;
  html?: string;
  text?: string;
}

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {
    const promise: Promise<boolean> = Promise.resolve(this.test());

    promise
      .then((value: boolean) => {
        if (!value) throw new Error('Error starting the mail service');

        return logger.log('MailService running');
      })
      .catch((err) => logger.error(err));
  }

  async test() {
    return await this.mailerService.verifyAllTransporters();
  }

  private get emailTemplateOptions() {
    const systemUrl = (envs.feUrl || 'http://localhost:5173').replace(
      /\/+$/,
      '',
    );

    return { systemUrl };
  }

  private get logoAttachment() {
    return {
      filename: 'logo-unah.png',
      content: SGOA_LOGO_BASE64,
      encoding: 'base64',
      cid: SGOA_LOGO_CID,
      contentDisposition: 'inline' as const,
    };
  }

  async sendMail({
    to,
    message = 'Notificación automática de SGOA UNAH.',
    subject = 'Notificación de SGOA UNAH',
    html,
    text,
  }: ISendMail): Promise<SentMessageInfo> {
    const email = envs.email;

    if (!email) throw new Error('Environment variable EMAIL is not set!');

    return await this.mailerService.sendMail({
      from: `${SGOA_BRAND_NAME} <${email}>`,
      replyTo: email,
      to,
      subject,
      text: text ?? message,
      html,
      headers: {
        'Content-Language': 'es',
      },
      attachments: html?.includes(`cid:${SGOA_LOGO_CID}`)
        ? [this.logoAttachment]
        : undefined,
    });
  }

  async sendResetPassword(
    to: string,
    token: string,
    name?: string,
  ): Promise<SentMessageInfo> {
    const { systemUrl } = this.emailTemplateOptions;
    const resetPasswordLink = `${systemUrl}/auth/reset-password?token=${encodeURIComponent(
      token,
    )}`;

    return await this.sendMail({
      to,
      subject: 'Restablece tu contraseña · SGOA UNAH',
      html: TEMPLATE_RESET_PASSWORD(resetPasswordLink, name),
      text: TEMPLATE_RESET_PASSWORD_TEXT(resetPasswordLink, name),
    });
  }

  async sendTemporaryPassword(
    to: string,
    tempPassword: string,
    name?: string,
  ): Promise<SentMessageInfo> {
    return await this.sendMail({
      to,
      subject: 'Tu acceso a SGOA UNAH · Contraseña temporal',
      html: TEMPLATE_TEMP_PASSWORD(
        tempPassword,
        name,
        this.emailTemplateOptions,
      ),
      text: TEMPLATE_TEMP_PASSWORD_TEXT(
        tempPassword,
        name,
        this.emailTemplateOptions,
      ),
    });
  }
}
