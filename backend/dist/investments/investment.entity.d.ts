import { User } from '../users/user.entity';
export declare class Investment {
    id: string;
    userId: string;
    user: User;
    investmentName: string;
    investmentType: string;
    investedAmount: number;
    currentValue: number;
    purchaseDate: string;
    createdAt: Date;
    updatedAt: Date;
}
