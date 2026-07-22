import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { Investment } from './investment.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';

@Injectable()
export class InvestmentsService {
  constructor(
    @InjectRepository(Investment)
    private readonly investmentRepository: Repository<Investment>,
  ) {}

  async create(userId: string, createDto: CreateInvestmentDto): Promise<Investment> {
    const investment = this.investmentRepository.create({
      ...createDto,
      userId,
      investedAmount: Number(createDto.investedAmount),
      currentValue: Number(createDto.currentValue),
    });
    return this.investmentRepository.save(investment);
  }

  async findAll(
    userId: string,
    query?: { search?: string; type?: string; page?: number; limit?: number },
  ) {
    const page = query?.page ? Math.max(1, Number(query.page)) : 1;
    const limit = query?.limit ? Math.max(1, Number(query.limit)) : 50;
    const skip = (page - 1) * limit;

    const whereCondition: FindOptionsWhere<Investment> = { userId };

    if (query?.type) {
      whereCondition.investmentType = query.type;
    }

    if (query?.search) {
      whereCondition.investmentName = Like(`%${query.search}%`);
    }

    const [items, total] = await this.investmentRepository.findAndCount({
      where: whereCondition,
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });

    // Format numbers cleanly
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

  async findOne(userId: string, id: string): Promise<Investment> {
    const investment = await this.investmentRepository.findOne({ where: { id } });
    if (!investment) {
      throw new NotFoundException(`Investment with ID ${id} not found`);
    }
    if (investment.userId !== userId) {
      throw new ForbiddenException('You do not have permission to access this investment');
    }
    return {
      ...investment,
      investedAmount: Number(investment.investedAmount),
      currentValue: Number(investment.currentValue),
    };
  }

  async update(userId: string, id: string, updateDto: UpdateInvestmentDto): Promise<Investment> {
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

  async remove(userId: string, id: string): Promise<{ message: string }> {
    const investment = await this.findOne(userId, id);
    await this.investmentRepository.remove(investment);
    return { message: 'Investment deleted successfully' };
  }

  async getUserInvestmentsRaw(userId: string): Promise<Investment[]> {
    const items = await this.investmentRepository.find({ where: { userId } });
    return items.map((item) => ({
      ...item,
      investedAmount: Number(item.investedAmount),
      currentValue: Number(item.currentValue),
    }));
  }
}
