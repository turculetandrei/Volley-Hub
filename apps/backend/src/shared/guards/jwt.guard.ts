import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

export type JwtRole = 'admin' | 'organizer' | 'player';

export type JwtUserPayload = {
  id: string;
  role: JwtRole;
  email?: string;
  firstName?: string;
  lastName?: string;
};

/**
 * Guard pentru autentificare JWT.
 * Strategia reală (passport-jwt) se configurează în modul Auth (în Faza 2).
 */
@Injectable()
export class JwtGuard extends AuthGuard('jwt') {}
