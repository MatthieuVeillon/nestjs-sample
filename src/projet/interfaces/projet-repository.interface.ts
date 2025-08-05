import { CreateProjetDto } from '../dto/create-projet.dto';
import { UpdateProjetDto } from '../dto/update-projet.dto';
import { Projet } from '../entities/projet.entity';

export interface IProjetRepository {
  create(createProjetDto: CreateProjetDto): Promise<Projet>;
  findAll(): Promise<Projet[]>;
  findOne(id: number): Promise<Projet | null>;
  update(id: number, updateProjetDto: UpdateProjetDto): Promise<Projet | null>;
  remove(id: number): Promise<boolean>;
}