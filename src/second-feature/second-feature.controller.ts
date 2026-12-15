import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { SecondFeatureService } from './second-feature.service.js';
import { CreateSecondFeatureDto } from './dto/create-second-feature.dto.js';
import { UpdateSecondFeatureDto } from './dto/update-second-feature.dto.js';

@Controller('second-feature') // localhost:8080/second-feature
@UsePipes(new ValidationPipe({ whitelist: true })) // checks the DTO rules and drops unknown fields
export class SecondFeatureController {
  constructor(private readonly secondFeatureService: SecondFeatureService) {}

  @Post()
  create(@Body() createSecondFeatureDto: CreateSecondFeatureDto) {
    return this.secondFeatureService.create(createSecondFeatureDto);
  }

  @Get()
  findAll() {
    return this.secondFeatureService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.secondFeatureService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSecondFeatureDto: UpdateSecondFeatureDto,
  ) {
    return this.secondFeatureService.update(id, updateSecondFeatureDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.secondFeatureService.remove(id);
  }
}
