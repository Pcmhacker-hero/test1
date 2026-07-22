import { Repository } from 'typeorm';
import { Investment } from './investment.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';
export declare class InvestmentsService {
    private readonly investmentRepository;
    constructor(investmentRepository: Repository<Investment>);
    create(userId: string, createDto: CreateInvestmentDto): Promise<Investment>;
    findAll(userId: string, query?: {
        search?: string;
        type?: string;
        page?: number;
        limit?: number;
    }): Promise<{
        data: {
            investedAmount: number;
            currentValue: number;
            id: string;
            userId: string;
            user: import("../users/user.entity").User;
            investmentName: string;
            investmentType: string;
            purchaseDate: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(userId: string, id: string): Promise<Investment>;
    update(userId: string, id: string, updateDto: UpdateInvestmentDto): Promise<Investment>;
    remove(userId: string, id: string): Promise<{
        message: string;
    }>;
    getUserInvestmentsRaw(userId: string): Promise<Investment[]>;
}
