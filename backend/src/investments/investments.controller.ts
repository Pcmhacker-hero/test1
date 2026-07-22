import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { InvestmentsService } from './investments.service';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';

@ApiTags('Investments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('investments')
export class InvestmentsController {
  constructor(private readonly investmentsService: InvestmentsService) {}

  @ApiOperation({ summary: 'Create a new investment holding' })
  @ApiResponse({ status: 201, description: 'Investment created successfully' })
  @Post()
  async create(@Request() req, @Body() createDto: CreateInvestmentDto) {
    return this.investmentsService.create(req.user.id, createDto);
  }

  @ApiOperation({ summary: 'Retrieve all investment holdings for current user' })
  @ApiQuery({ name: 'search', required: false, description: 'Search by investment name' })
  @ApiQuery({ name: 'type', required: false, description: 'Filter by investment type' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (default: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (default: 50)' })
  @Get()
  async findAll(
    @Request() req,
    @Query('search') search?: string,
    @Query('type') type?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.investmentsService.findAll(req.user.id, { search, type, page, limit });
  }

  @ApiOperation({ summary: 'Get details of a specific investment by ID' })
  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.investmentsService.findOne(req.user.id, id);
  }

  @ApiOperation({ summary: 'Update an existing investment holding' })
  @Put(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateDto: UpdateInvestmentDto,
  ) {
    return this.investmentsService.update(req.user.id, id, updateDto);
  }

  @ApiOperation({ summary: 'Delete an investment holding' })
  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.investmentsService.remove(req.user.id, id);
  }
}
