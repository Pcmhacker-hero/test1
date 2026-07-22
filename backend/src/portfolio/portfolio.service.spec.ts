import { Test, TestingModule } from '@nestjs/testing';
import { PortfolioService } from './portfolio.service';
import { InvestmentsService } from '../investments/investments.service';

describe('PortfolioService', () => {
  let portfolioService: PortfolioService;
  let investmentsService: jest.Mocked<InvestmentsService>;

  beforeEach(async () => {
    const mockInvestmentsService = {
      getUserInvestmentsRaw: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PortfolioService,
        { provide: InvestmentsService, useValue: mockInvestmentsService },
      ],
    }).compile();

    portfolioService = module.get<PortfolioService>(PortfolioService);
    investmentsService = module.get(InvestmentsService);
  });

  it('should accurately calculate totalInvested, currentValue, profit, and profitPercentage', async () => {
    investmentsService.getUserInvestmentsRaw.mockResolvedValue([
      {
        id: '1',
        userId: 'u1',
        investmentName: 'HDFC Flexi Cap',
        investmentType: 'Mutual Fund',
        investedAmount: 10000,
        currentValue: 12500,
        purchaseDate: '2026-06-01',
        createdAt: new Date(),
        updatedAt: new Date(),
        user: null,
      },
      {
        id: '2',
        userId: 'u1',
        investmentName: 'Apple Inc Stock',
        investmentType: 'Stock',
        investedAmount: 40000,
        currentValue: 49500,
        purchaseDate: '2026-05-15',
        createdAt: new Date(),
        updatedAt: new Date(),
        user: null,
      },
    ]);

    const summary = await portfolioService.getSummary('u1');

    expect(summary.totalInvested).toBe(50000);
    expect(summary.currentValue).toBe(62000);
    expect(summary.profit).toBe(12000);
    expect(summary.profitPercentage).toBe(24);
    expect(summary.totalHoldings).toBe(2);
  });

  it('should handle zero investments gracefully', async () => {
    investmentsService.getUserInvestmentsRaw.mockResolvedValue([]);

    const summary = await portfolioService.getSummary('u1');

    expect(summary.totalInvested).toBe(0);
    expect(summary.currentValue).toBe(0);
    expect(summary.profit).toBe(0);
    expect(summary.profitPercentage).toBe(0);
  });
});
