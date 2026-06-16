import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Activar las validaciones globales usando class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Borra propiedades del body que no estén en el DTO
      forbidNonWhitelisted: true, // Lanza error si mandan propiedades no permitidas
      transform: true, // Convierte tipos automáticamente (ej. strings a números)
    }),
  );

  // 2. Configurar la documentación interactiva con Swagger
  const config = new DocumentBuilder()
    .setTitle('FreelanceHub API')
    .setDescription('Plataforma de publicación de servicios freelance - Parcial')
    .setVersion('1.0')
    .addBearerAuth() // Habilita el botón de candado en Swagger para poner el token JWT
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Configura la ruta /api requerida

  await app.listen(3000);
  console.log(`Aplicación corriendo exitosamente en: http://localhost:3000`);
  console.log(`Documentación de Swagger disponible en: http://localhost:3000/api`);
}
bootstrap();