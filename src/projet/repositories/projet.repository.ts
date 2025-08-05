import { Injectable } from '@nestjs/common';
import { CreateProjetDto } from '../dto/create-projet.dto';
import { UpdateProjetDto } from '../dto/update-projet.dto';
import { Projet } from '../entities/projet.entity';
import { IProjetRepository } from '../interfaces/projet-repository.interface';

@Injectable()
export class ProjetRepository implements IProjetRepository {
  private projets: Projet[] = [];
  private currentId = 1;

  create(createProjetDto: CreateProjetDto): Promise<Projet> {
    const projet = new Projet();
    projet.id = this.currentId++;
    projet.nom = createProjetDto.nom as string;
    projet.description = createProjetDto.description as string;

    this.projets.push(projet);
    return Promise.resolve(projet);
  }

  findAll(): Promise<Projet[]> {
    return Promise.resolve(this.projets);
  }

  findOne(id: number): Promise<Projet | null> {
    const projet = this.projets.find((p) => p.id === id) || null;
    return Promise.resolve(projet);
  }

  update(id: number, updateProjetDto: UpdateProjetDto): Promise<Projet | null> {
    const projet = this.projets.find((p) => p.id === id);
    if (!projet) return Promise.resolve(null);

    Object.assign(projet, updateProjetDto);
    return Promise.resolve(projet);
  }

  remove(id: number): Promise<boolean> {
    const index = this.projets.findIndex((p) => p.id === id);
    if (index === -1) return Promise.resolve(false);

    this.projets.splice(index, 1);
    return Promise.resolve(true);
  }
}
