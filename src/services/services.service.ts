import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
  ) {}

  // Guarda el servicio en la DB enlazándolo al ID extraído del JWT
  async create(createServiceDto: CreateServiceDto, userId: number) {
    const service = this.serviceRepository.create({
      ...createServiceDto,
      provider: { id: userId } as User, // Genera la relación usando la FK
    });

    const serviceGuardado = await this.serviceRepository.save(service);
    
    return {
      message: 'Servicio publicado con éxito',
      id: serviceGuardado.id,
      title: serviceGuardado.title,
    };
  }

  // Retorna el catálogo público
  async findAllPublic() {
    const services = await this.serviceRepository.find({
      relations: {provider: true},
      select: {
        id: true,
        title: true,
        category: true,
        description: true,
        price: true,
        provider: {
          name: true, // Requerimiento: SOLO el nombre del freelancer
        },
      },
    });

    // Mapeamos para limpiar la estructura y dejar el formato plano que pide el parcial
    return services.map(service => ({
      id: service.id,
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      freelancer: service.provider ? service.provider.name : 'No asignado',
    }));
  }
}