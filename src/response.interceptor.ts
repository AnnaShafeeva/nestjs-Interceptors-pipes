import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Response<T> {
  status: string;
  data: T | string;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    return next.handle().pipe(
      map((data: T) => ({
        status: 'success',
        data,
      })),
      catchError((error: unknown) => {
        const errorMessage =
          error instanceof Error ? error.message : 'Unknown error';

        return of({
          status: 'fail',
          data: errorMessage,
        });
      }),
    );
  }
}
