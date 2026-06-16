import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post() // Ruta final: POST /services
  @UseGuards(AuthGuard) // Protegemos el endpoint
  create(@Body() createServiceDto: CreateServiceDto, @Request() req: any) {
    // El payload del JWT guarda el ID del usuario en la propiedad 'sub'
    const userId = req.user.sub;
    return this.servicesService.create(createServiceDto, userId);
  }
}