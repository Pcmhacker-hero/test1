import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { InvestmentsService } from './investments.service';
import { Investment } from './investment.entity';

describe('InvestmentsService', () => {
  let service: InvestmentsService;
  let repository: any;

  const mockInvestment: Partial<Investment> = {
    id: 'inv-uuid-1',
    userId: 'user-uuid-1',
    investmentName: 'HDFC Flexi Cap Fund',
    investmentType: 'Mutual Fund',
    investedAmount: 10000,
    currentValue: 12500,
    purchaseDate: '2026-06-01',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const mockRepository = {
      create: jest.fn().mockImplementation((dto) => dto),
      save: jest.fn().mockImplementation((inv) => Promise.resolve({ id: 'inv-uuid-1', ...inv })),
      findAndCount: jest.fn().mockResolvedValue([[mockInvestment], 1]),
      findOne: jest.fn().mockResolvedValue(mockInvestment),
      find: jest.fn().mockResolvedValue([mockInvestment]),
      remove: jest.fn().mockResolvedValue(mockInvestment),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvestmentsService,
        {
          provide: getRepositoryToken(Investment),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<InvestmentsService>(InvestmentsService);
    repository = module.get(getRepositoryToken(Investment));
  });

  it('should create an investment', async () => {
    const dto = {
      investmentName: 'HDFC Flexi Cap Fund',
      investmentType: 'Mutual Fund',
      investedAmount: 10000,
      currentValue: 12500,
      purchaseDate: '2026-06-01',
    };

    const result = await service.create('user-uuid-1', dto);
    expect(result).toHaveProperty('id');
    expect(result.investmentName).toBe('HDFC Flexi Cap Fund');
  });

  it('should find all investments for a user', async () => {
    const result = await service.findAll('user-uuid-1');
    expect(result.data).toHaveLength(1);
    expect(result.meta.total).toBe(1);
  });

  it('should throw NotFoundException if investment does not exist', async () => {
    repository.findOne.mockResolvedValue(null);
    await expect(service.findOne('user-uuid-1', 'non-existent')).rejects.toThrow(
      NotFoundException,
    );
  });
});
