import { Investment } from '../investments/investment.entity';
export declare class User {
    id: string;
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
    investments: Investment[];
}
