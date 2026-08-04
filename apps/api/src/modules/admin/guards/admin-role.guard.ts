import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { prisma } from '@health-companion/database';

@Injectable()
export class AdminRoleGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const userPayload = request.user;

    if (!userPayload || !userPayload.userId) {
      throw new ForbiddenException('User authentication required');
    }

    const user = await prisma.user.findUnique({
      where: { id: userPayload.userId },
      select: { role: true, isActive: true },
    });

    if (!user || !user.isActive) {
      throw new ForbiddenException('Account is inactive or disabled');
    }

    if (user.role !== 'ADMIN') {
      throw new ForbiddenException('Access denied: Requires ADMIN role');
    }

    return true;
  }
}
