import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsDateString, Min } from 'class-validator';

export class CreateInvestmentDto {
  @ApiProperty({ example: 'HDFC Flexi Cap Fund', description: 'Name of the investment' })
  @IsNotEmpty()
  @IsString()
  investmentName: string;

  @ApiProperty({ example: 'Mutual Fund', description: 'Type/Category of investment (e.g. Stock, Crypto, Mutual Fund, Real Estate)' })
  @IsNotEmpty()
  @IsString()
  investmentType: string;

  @ApiProperty({ example: 10000, description: 'Initial invested amount' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  investedAmount: number;

  @ApiProperty({ example: 12500, description: 'Current valuation of investment' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  currentValue: number;

  @ApiProperty({ example: '2026-06-01', description: 'Purchase date in YYYY-MM-DD format' })
  @IsNotEmpty()
  @IsDateString()
  purchaseDate: string;
}
