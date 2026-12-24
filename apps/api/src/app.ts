import { EditorialController } from "./editorial";
import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { JwtModule } from "@nestjs/jwt";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { Cases } from "./cases";
import { AdminController, CaseController, ConsultationController, HealthController, StaffController } from "./controllers";
import { Database } from "./database";
import { StaffAuth, StaffGuard } from "./staff";
import { Workspace } from "./workspace";

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory() {
        const secret = process.env.STAFF_JWT_SECRET;
        if (!secret || secret.length < 48) throw new Error("Configure a random STAFF_JWT_SECRET of at least 48 characters.");
        return { secret };
      },
    }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
  ],
  controllers: [EditorialController, HealthController, ConsultationController, StaffController, AdminController, CaseController],
  providers: [Database, Cases, Workspace, StaffAuth, StaffGuard, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
