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
export declare class PortfolioService {
    private readonly investmentsService;
    constructor(investmentsService: InvestmentsService);
    getSummary(userId: string): Promise<PortfolioSummaryResponse>;
}
