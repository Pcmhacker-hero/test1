import { InvestmentsService } from './investments.service';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';
export declare class InvestmentsController {
    private readonly investmentsService;
    constructor(investmentsService: InvestmentsService);
    create(req: any, createDto: CreateInvestmentDto): Promise<import("./investment.entity").Investment>;
    findAll(req: any, search?: string, type?: string, page?: number, limit?: number): Promise<{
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
    findOne(req: any, id: string): Promise<import("./investment.entity").Investment>;
    update(req: any, id: string, updateDto: UpdateInvestmentDto): Promise<import("./investment.entity").Investment>;
    remove(req: any, id: string): Promise<{
        message: string;
    }>;
}
