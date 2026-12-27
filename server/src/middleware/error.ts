import { Request, Response, NextFunction } from 'express';

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(status: number, message: string, code = 'error', details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  static badRequest(message: string, details?: unknown) {
    return new ApiError(400, message, 'bad_request', details);
  }

  static unauthorized(message = 'Authentication required') {
    return new ApiError(401, message, 'unauthorized');
  }

  static forbidden(message = 'You do not have permission to do that') {
    return new ApiError(403, message, 'forbidden');
  }

  static notFound(message = 'Resource not found') {
    return new ApiError(404, message, 'not_found');
  }

  static conflict(message: string, details?: unknown) {
    return new ApiError(409, message, 'conflict', details);
  }
}

export function asyncHandler<T extends Request>(
  handler: (req: T, res: Response, next: NextFunction) => Promise<unknown>,
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(handler(req as T, res, next)).catch(next);
  };
}

export function notFoundHandler(req: Request, _res: Response, next: NextFunction) {
  next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof ApiError) {
    res.status(error.status).json({
      error: { code: error.code, message: error.message, details: error.details },
    });
    return;
  }

  // Mongoose duplicate key
  const mongoError = error as { code?: number; keyValue?: Record<string, unknown> };
  if (mongoError?.code === 11000) {
    res.status(409).json({
      error: {
        code: 'duplicate',
        message: 'A record with those details already exists',
        details: mongoError.keyValue,
      },
    });
    return;
  }

  if (error instanceof Error && error.name === 'CastError') {
    res.status(400).json({ error: { code: 'bad_request', message: 'Invalid identifier' } });
    return;
  }

  console.error('[error]', error);
  res.status(500).json({
    error: {
      code: 'internal_error',
      message: 'Something went wrong on our side',
    },
  });
}
