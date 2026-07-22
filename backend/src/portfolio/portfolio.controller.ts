import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PortfolioService } from './portfolio.service';

@ApiTags('Portfolio Summary')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('portfolio')
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @ApiOperation({ summary: 'Get overall portfolio performance summary and metrics' })
  @ApiResponse({
    status: 200,
    description: 'Portfolio summary containing totalInvested, currentValue, profit, and profitPercentage',
  })
  @Get('summary')
  async getSummary(@Request() req) {
    return this.portfolioService.getSummary(req.user.id);
  }
}
