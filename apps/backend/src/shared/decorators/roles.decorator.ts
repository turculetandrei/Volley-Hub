import { SetMetadata } from '@nestjs/common';
import { JwtRole } from '../guards/jwt.guard';

export const ROLES_KEY = 'roles';

/**
 * Decorator pentru roluri permise.
 */
export const Roles = (...roles: JwtRole[]) => SetMetadata(ROLES_KEY, roles);
