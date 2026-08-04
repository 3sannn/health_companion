import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { AdminRepository } from './admin.repository';
import { AdminRoleGuard } from './guards/admin-role.guard';

@Module({
  controllers: [AdminController],
  providers: [AdminService, AdminRepository, AdminRoleGuard],
  exports: [AdminService, AdminRepository, AdminRoleGuard],
})
export class AdminModule {}
