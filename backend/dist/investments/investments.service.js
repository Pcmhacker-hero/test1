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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const investment_entity_1 = require("./investment.entity");
let InvestmentsService = class InvestmentsService {
    constructor(investmentRepository) {
        this.investmentRepository = investmentRepository;
    }
    async create(userId, createDto) {
        const investment = this.investmentRepository.create({
            ...createDto,
            userId,
            investedAmount: Number(createDto.investedAmount),
            currentValue: Number(createDto.currentValue),
        });
        return this.investmentRepository.save(investment);
    }
    async findAll(userId, query) {
        const page = query?.page ? Math.max(1, Number(query.page)) : 1;
        const limit = query?.limit ? Math.max(1, Number(query.limit)) : 50;
        const skip = (page - 1) * limit;
        const whereCondition = { userId };
        if (query?.type) {
            whereCondition.investmentType = query.type;
        }
        if (query?.search) {
            whereCondition.investmentName = (0, typeorm_2.Like)(`%${query.search}%`);
        }
        const [items, total] = await this.investmentRepository.findAndCount({
            where: whereCondition,
            order: { createdAt: 'DESC' },
            skip,
            take: limit,
        });
        const formattedItems = items.map((item) => ({
            ...item,
            investedAmount: Number(item.investedAmount),
            currentValue: Number(item.currentValue),
        }));
        return {
            data: formattedItems,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(userId, id) {
        const investment = await this.investmentRepository.findOne({ where: { id } });
        if (!investment) {
            throw new common_1.NotFoundException(`Investment with ID ${id} not found`);
        }
        if (investment.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have permission to access this investment');
        }
        return {
            ...investment,
            investedAmount: Number(investment.investedAmount),
            currentValue: Number(investment.currentValue),
        };
    }
    async update(userId, id, updateDto) {
        const investment = await this.findOne(userId, id);
        if (updateDto.investedAmount !== undefined) {
            updateDto.investedAmount = Number(updateDto.investedAmount);
        }
        if (updateDto.currentValue !== undefined) {
            updateDto.currentValue = Number(updateDto.currentValue);
        }
        Object.assign(investment, updateDto);
        const updated = await this.investmentRepository.save(investment);
        return {
            ...updated,
            investedAmount: Number(updated.investedAmount),
            currentValue: Number(updated.currentValue),
        };
    }
    async remove(userId, id) {
        const investment = await this.findOne(userId, id);
        await this.investmentRepository.remove(investment);
        return { message: 'Investment deleted successfully' };
    }
    async getUserInvestmentsRaw(userId) {
        const items = await this.investmentRepository.find({ where: { userId } });
        return items.map((item) => ({
            ...item,
            investedAmount: Number(item.investedAmount),
            currentValue: Number(item.currentValue),
        }));
    }
};
exports.InvestmentsService = InvestmentsService;
exports.InvestmentsService = InvestmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(investment_entity_1.Investment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], InvestmentsService);
//# sourceMappingURL=investments.service.js.map