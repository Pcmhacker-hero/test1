"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortfolioService = void 0;
const common_1 = require("@nestjs/common");
const investments_service_1 = require("../investments/investments.service");
let PortfolioService = class PortfolioService {
    constructor(investmentsService) {
        this.investmentsService = investmentsService;
    }
    async getSummary(userId) {
        const investments = await this.investmentsService.getUserInvestmentsRaw(userId);
        let totalInvested = 0;
        let currentValue = 0;
        const categoryMap = {};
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
        const profitPercentage = totalInvested > 0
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
};
exports.PortfolioService = PortfolioService;
exports.PortfolioService = PortfolioService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [investments_service_1.InvestmentsService])
], PortfolioService);
//# sourceMappingURL=portfolio.service.js.map