import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProjetModule } from './projet/projet.module';
import { ProjetModule } from './projet/projet.module';

@Module({
  imports: [ProjetModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
