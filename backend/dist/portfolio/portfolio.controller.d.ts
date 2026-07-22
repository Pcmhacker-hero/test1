import { PortfolioService } from './portfolio.service';
export declare class PortfolioController {
    private readonly portfolioService;
    constructor(portfolioService: PortfolioService);
    getSummary(req: any): Promise<import("./portfolio.service").PortfolioSummaryResponse>;
}
