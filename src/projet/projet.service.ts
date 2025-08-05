import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { CreateProjetDto } from './dto/create-projet.dto';
import { UpdateProjetDto } from './dto/update-projet.dto';
import type { IProjetRepository } from './interfaces/projet-repository.interface';
import { Projet } from './entities/projet.entity';
import { PROJET_REPOSITORY_TOKEN } from './projet.module';

@Injectable()
export class ProjetService {
  constructor(
    @Inject(PROJET_REPOSITORY_TOKEN)
    private readonly projetRepository: IProjetRepository,
  ) {}

  async create(createProjetDto: CreateProjetDto): Promise<Projet> {
    return await this.projetRepository.create(createProjetDto);
  }

  async findAll(): Promise<Projet[]> {
    return await this.projetRepository.findAll();
  }

  async findOne(id: number): Promise<Projet> {
    const projet = await this.projetRepository.findOne(id);
    if (!projet) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }
    return projet;
  }

  async update(id: number, updateProjetDto: UpdateProjetDto): Promise<Projet> {
    const projet = await this.projetRepository.update(id, updateProjetDto);
    if (!projet) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }
    return projet;
  }

  async remove(id: number): Promise<void> {
    const deleted = await this.projetRepository.remove(id);
    if (!deleted) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }
  }
}
