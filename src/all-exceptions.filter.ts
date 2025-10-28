import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

interface ExceptionResponse {
  message?: string | string[];
  code?: number;
  [key: string]: unknown;
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    let status: number;
    let message: string | string[];
    let code: number;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse() as
        | string
        | ExceptionResponse;

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else {
        message = exceptionResponse.message || exception.message;
      }

      if (
        typeof exceptionResponse === 'object' &&
        'code' in exceptionResponse
      ) {
        code = exceptionResponse.code as number;
      } else {
        code = status;
      }
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
      code = 500;
    }

    const formattedData = Array.isArray(message) ? message : [message];

    response.status(status).json({
      timestamp: new Date().toISOString(),
      status: 'fail',
      data: formattedData,
      code: code,
    });
  }
}
