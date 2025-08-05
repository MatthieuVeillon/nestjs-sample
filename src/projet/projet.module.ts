import { Module } from '@nestjs/common';
import { ProjetService } from './projet.service';
import { ProjetController } from './projet.controller';
import { ProjetRepository } from './repositories/projet.repository';

// Token pour l'injection de dépendance
export const PROJET_REPOSITORY_TOKEN = 'IProjetRepository';

@Module({
  controllers: [ProjetController],
  providers: [
    ProjetService,
    {
      provide: PROJET_REPOSITORY_TOKEN,
      useClass: ProjetRepository,
    },
  ],
})
export class ProjetModule {}
