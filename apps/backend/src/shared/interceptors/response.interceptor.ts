import {
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { Observable, catchError, map, throwError } from 'rxjs';

type SuccessResponse<T> = {
  success: true;
  data: T;
  message?: string;
};

type UniformErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function extractHttpExceptionMessage(exception: unknown): string {
  if (exception instanceof HttpException) {
    const response = exception.getResponse();
    if (typeof response === 'string') return response;
    if (isRecord(response)) {
      const maybeMessage = response.message;
      if (typeof maybeMessage === 'string') return maybeMessage;
    }
    return exception.message;
  }

  return 'Eroare neașteptată';
}

function extractHttpExceptionCode(exception: unknown): string {
  if (exception instanceof HttpException) {
    const response = exception.getResponse();
    if (isRecord(response)) {
      // Caz: { error: { code, message } }
      const maybeError = response.error;
      if (isRecord(maybeError)) {
        const maybeCode = maybeError.code;
        if (typeof maybeCode === 'string') return maybeCode;
      }

      // Caz: { code, message }
      const maybeCodeDirect = response.code;
      if (typeof maybeCodeDirect === 'string') return maybeCodeDirect;
    }
  }

  return 'UNKNOWN';
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, SuccessResponse<T>> {
  private readonly logger = new Logger(ResponseInterceptor.name);

  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<SuccessResponse<T>> {
    const http = context.switchToHttp();
    const request = http.getRequest<Record<string, unknown>>();
    const path = typeof request?.path === 'string' ? request.path : undefined;

    return next.handle().pipe(
      map((data: T) => ({ success: true, data }) as SuccessResponse<T>),
      catchError((err: unknown) => {
        const status =
          err instanceof HttpException
            ? err.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;
        const message = extractHttpExceptionMessage(err);
        const code = extractHttpExceptionCode(err);

        const details =
          err instanceof HttpException
            ? err.getResponse()
            : {
                originalError: err instanceof Error ? err.message : String(err),
              };

        const payload: UniformErrorResponse = {
          success: false,
          error: {
            code,
            message,
            details,
          },
        };

        this.logger.warn(
          `Request failed${path ? ` (${path})` : ''}: ${code} - ${message}`,
        );

        return throwError(() => new HttpException(payload, status));
      }),
    );
  }
}
