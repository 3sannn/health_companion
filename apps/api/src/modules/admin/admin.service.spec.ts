import { AdminService } from './admin.service';
import { AdminRepository } from './admin.repository';
import { UserRole } from './dtos/update-user-status.dto';

describe('AdminService Unit Tests', () => {
  let service: AdminService;
  let mockRepository: jest.Mocked<Partial<AdminRepository>>;

  beforeEach(() => {
    mockRepository = {
      getSystemOverviewCounts: jest.fn(),
      findUsers: jest.fn(),
      updateUserRoleAndStatus: jest.fn(),
      findSubscriptions: jest.fn(),
      findInvoices: jest.fn(),
      findAllFeatureFlags: jest.fn(),
      upsertFeatureFlag: jest.fn(),
    };

    service = new AdminService(mockRepository as AdminRepository);
  });

  it('should calculate analytics overview metrics correctly', async () => {
    mockRepository.getSystemOverviewCounts!.mockResolvedValue({
      totalUsers: 100,
      activeUsers: 90,
      activePaidSubscriptions: 25,
      totalInvoicesPaid: 50,
      totalRevenueUsd: 2500,
      activeFamilyGroups: 5,
    });

    const analytics = await service.getAnalyticsOverview();

    expect(analytics.totalUsers).toEqual(100);
    expect(analytics.activeUsers).toEqual(90);
    expect(analytics.revenue.totalRevenueUsd).toEqual(2500);
    expect(analytics.revenue.activePaidSubscriptions).toEqual(25);
    expect(analytics.activeFamilyGroups).toEqual(5);
  });

  it('should update user role and active status', async () => {
    mockRepository.updateUserRoleAndStatus!.mockResolvedValue({
      id: 'user-123',
      role: 'ADMIN',
      isActive: true,
    } as any);

    const updated = await service.updateUserStatus('user-123', {
      role: UserRole.ADMIN,
      isActive: true,
    });

    expect(updated.role).toEqual('ADMIN');
    expect(updated.isActive).toEqual(true);
    expect(mockRepository.updateUserRoleAndStatus).toHaveBeenCalledWith('user-123', {
      role: UserRole.ADMIN,
      isActive: true,
    });
  });

  it('should toggle feature flag state', async () => {
    mockRepository.upsertFeatureFlag!.mockResolvedValue({
      id: 'flag-1',
      key: 'ENABLE_FAMILY_PLAN',
      description: 'Feature flag ENABLE_FAMILY_PLAN',
      isEnabled: false,
      updatedAt: new Date(),
    } as any);

    const flag = await service.toggleFeatureFlag('ENABLE_FAMILY_PLAN', false);

    expect(flag.key).toEqual('ENABLE_FAMILY_PLAN');
    expect(flag.isEnabled).toEqual(false);
  });
});
