import { Injectable } from '@nestjs/common';
import { InvestmentsService } from '../investments/investments.service';

export interface PortfolioSummaryResponse {
  totalInvested: number;
  currentValue: number;
  profit: number;
  profitPercentage: number;
  totalHoldings?: number;
  categoryBreakdown?: Array<{
    type: string;
    investedAmount: number;
    currentValue: number;
    profit: number;
    count: number;
  }>;
}

@Injectable()
export class PortfolioService {
  constructor(private readonly investmentsService: InvestmentsService) {}

  async getSummary(userId: string): Promise<PortfolioSummaryResponse> {
    const investments = await this.investmentsService.getUserInvestmentsRaw(userId);

    let totalInvested = 0;
    let currentValue = 0;

    const categoryMap: {
      [type: string]: { investedAmount: number; currentValue: number; count: number };
    } = {};

    for (const item of investments) {
      const invested = Number(item.investedAmount) || 0;
      const current = Number(item.currentValue) || 0;

      totalInvested += invested;
      currentValue += current;

      const type = item.investmentType || 'Other';
      if (!categoryMap[type]) {
        categoryMap[type] = { investedAmount: 0, currentValue: 0, count: 0 };
      }
      categoryMap[type].investedAmount += invested;
      categoryMap[type].currentValue += current;
      categoryMap[type].count += 1;
    }

    const profit = Number((currentValue - totalInvested).toFixed(2));
    const profitPercentage =
      totalInvested > 0
        ? Number(((profit / totalInvested) * 100).toFixed(2))
        : 0;

    const categoryBreakdown = Object.keys(categoryMap).map((type) => {
      const catInvested = Number(categoryMap[type].investedAmount.toFixed(2));
      const catCurrent = Number(categoryMap[type].currentValue.toFixed(2));
      return {
        type,
        investedAmount: catInvested,
        currentValue: catCurrent,
        profit: Number((catCurrent - catInvested).toFixed(2)),
        count: categoryMap[type].count,
      };
    });

    return {
      totalInvested: Number(totalInvested.toFixed(2)),
      currentValue: Number(currentValue.toFixed(2)),
      profit,
      profitPercentage,
      totalHoldings: investments.length,
      categoryBreakdown,
    };
  }
}
