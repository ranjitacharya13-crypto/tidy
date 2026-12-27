import { NextFunction, Request, Response } from 'express';
import { AnyZodObject, ZodError, ZodTypeAny } from 'zod';
import { ApiError } from './error';

type RequestPart = 'body' | 'query' | 'params';

export function validate(schema: ZodTypeAny, part: RequestPart = 'body') {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[part]);
      if (part === 'query') {
        // Express 5 exposes a getter-only query. Assigning is safe on Express 4,
        // and the parsed value is also attached for handlers that prefer it.
        (req as Request & { validatedQuery?: unknown }).validatedQuery = parsed;
      } else {
        req[part] = parsed;
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(
          ApiError.badRequest(
            'Please check the highlighted fields',
            error.issues.map((issue) => ({
              path: issue.path.join('.'),
              message: issue.message,
            })),
          ),
        );
        return;
      }
      next(error);
    }
  };
}

export function parseOrThrow<T extends ZodTypeAny>(schema: T, value: unknown): ReturnType<T['parse']> {
  try {
    return schema.parse(value);
  } catch (error) {
    if (error instanceof ZodError) {
      throw ApiError.badRequest(
        'Please check the highlighted fields',
        error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      );
    }
    throw error;
  }
}

export type { AnyZodObject };
