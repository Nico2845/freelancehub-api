import { Controller, Get } from '@nestjs/common';
import { ServicesService } from './services.service';

@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services') // Ruta final: GET /public/services
  findAll() {
    return this.servicesService.findAllPublic();
  }
}