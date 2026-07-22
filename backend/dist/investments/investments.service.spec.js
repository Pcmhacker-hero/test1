"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const typeorm_1 = require("@nestjs/typeorm");
const common_1 = require("@nestjs/common");
const investments_service_1 = require("./investments.service");
const investment_entity_1 = require("./investment.entity");
describe('InvestmentsService', () => {
    let service;
    let repository;
    const mockInvestment = {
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
        const module = await testing_1.Test.createTestingModule({
            providers: [
                investments_service_1.InvestmentsService,
                {
                    provide: (0, typeorm_1.getRepositoryToken)(investment_entity_1.Investment),
                    useValue: mockRepository,
                },
            ],
        }).compile();
        service = module.get(investments_service_1.InvestmentsService);
        repository = module.get((0, typeorm_1.getRepositoryToken)(investment_entity_1.Investment));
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
        await expect(service.findOne('user-uuid-1', 'non-existent')).rejects.toThrow(common_1.NotFoundException);
    });
});
//# sourceMappingURL=investments.service.spec.js.map