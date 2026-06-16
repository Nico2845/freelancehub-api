import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServicesService } from './services.service';
import { ServicesController } from './services.controller';
import { PublicController } from './public.controller';
import { Service } from './entities/service.entity';
import { AuthModule } from '../auth/auth.module'; // Importante para validar el token

@Module({
  imports: [
    TypeOrmModule.forFeature([Service]),
    AuthModule, // Importamos el módulo de autenticación
  ],
  controllers: [ServicesController, PublicController], // Registramos ambos controladores
  providers: [ServicesService],
})
export class ServicesModule {}