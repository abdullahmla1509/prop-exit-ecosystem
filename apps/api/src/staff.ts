import {
  CanActivate, ExecutionContext, Injectable, UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import type { Request } from "express";
import { compare, hashSync } from "bcryptjs";
import { randomUUID } from "node:crypto";

const tokenIssuer = "propexit";
const tokenAudience = "propexit-staff";
const ttlSeconds = 60 * 60;

interface StaffClaims {
  sub: string;
  role: "staff";
  instance: string;
}

export interface StaffRequest extends Request {
  staff: StaffClaims;
}

@Injectable()
export class StaffAuth {
  private readonly email = process.env.STAFF_EMAIL?.trim().toLowerCase();
  private readonly password = process.env.STAFF_PASSWORD;
  private readonly instance = randomUUID();
  private readonly digest: string;

  constructor(private readonly jwt: JwtService) {
    if (!this.email || !this.password || this.password.length < 16 || Buffer.byteLength(this.password) > 72) {
      throw new Error("Configure STAFF_EMAIL and a staff password between 16 and 72 bytes.");
    }
    this.digest = hashSync(this.password, 12);
  }

  async signIn(email: string, password: string) {
    const valid = Buffer.byteLength(password) <= 72 && await compare(password, this.digest);
    if (!valid || this.email !== email.toLowerCase()) {
      throw new UnauthorizedException("The email or password was not recognized.");
    }
    const claims: StaffClaims = { sub: this.email, role: "staff", instance: this.instance };
    return {
      token: await this.jwt.signAsync(claims, {
        algorithm: "HS256", issuer: tokenIssuer, audience: tokenAudience, expiresIn: ttlSeconds,
      }),
      expiresIn: ttlSeconds,
    };
  }

  async authenticate(token: string): Promise<StaffClaims> {
    try {
      const claims = await this.jwt.verifyAsync<StaffClaims>(token, {
        algorithms: ["HS256"], issuer: tokenIssuer, audience: tokenAudience,
      });
      if (claims.role === "staff" && claims.sub === this.email && claims.instance === this.instance) return claims;
    } catch {
      // Invalid and expired sessions share the same public response.
    }
    throw new UnauthorizedException("Sign in to continue.");
  }
}

@Injectable()
export class StaffGuard implements CanActivate {
  constructor(private readonly auth: StaffAuth) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<StaffRequest>();
    const token = request.headers.authorization?.match(/^Bearer ([^ ]+)$/i)?.[1];
    if (!token) throw new UnauthorizedException("Sign in to continue.");
    request.staff = await this.auth.authenticate(token);
    return true;
  }
}
