import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtUserPayload } from '../guards/jwt.guard';

/**
 * Returnează user-ul din request (setat de JwtGuard / Passport).
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<{ user?: JwtUserPayload }>();
    return request.user;
  },
);
