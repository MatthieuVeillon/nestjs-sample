import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
} from '@nestjs/common';
import { ProjetService } from './projet.service';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';
import {
  type CreateProjetDto,
  createProjetSchema,
  type UpdateProjetDto,
  updateProjetSchema,
} from './projet.dto';

@Controller('projet')
export class ProjetController {
  constructor(private readonly projetService: ProjetService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(createProjetSchema))
  create(@Body() createProjetDto: CreateProjetDto) {
    return this.projetService.create(createProjetDto);
  }

  @Get()
  findAll() {
    return this.projetService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projetService.findOne(+id);
  }

  @Patch(':id')
  @UsePipes(new ZodValidationPipe(updateProjetSchema))
  update(@Param('id') id: string, @Body() updateProjetDto: UpdateProjetDto) {
    return this.projetService.update(+id, updateProjetDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projetService.remove(+id);
  }
}
