import { Injectable, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from './entities/user.entity';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  // Este método ejecuta el Seed automáticamente al iniciar la aplicación
  async onModuleInit() {
    const userCount = await this.userRepository.count();
    if (userCount === 0) {
      console.log('--- Ejecutando SEED de usuarios ---');
      const seedUser = this.userRepository.create({
        email: 'freelancer@esen.edu.sv',
        name: 'Ing. Alex Mendoza',
        password: 'Password123', // Simulado sin cifrar según requerimiento del examen
      });
      await this.userRepository.save(seedUser);
      console.log('Usuario seed creado: freelancer@esen.edu.sv / Password123');
    }
  }

  // Método de Login solicitado
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Buscamos el usuario en la DB
    const user = await this.userRepository.findOne({ where: { email } });

    // Validación simulada pidiendo contraseña exacta directamente de la DB sin cifrar
    if (!user || user.password !== password) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    // Generamos el payload del JWT incluyendo el ID y Email del proveedor
    const payload = { sub: user.id, email: user.email, name: user.name };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}