import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { Md5PasswordMiddleware } from 'src/middlewares/md5-password.middleware';

@Module({
  providers: [UserService],
  controllers: [UserController]
})
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(Md5PasswordMiddleware).forRoutes('register')
    consumer.apply(Md5PasswordMiddleware).forRoutes('login')
    consumer.apply(Md5PasswordMiddleware).forRoutes('editpasswd')
  }
}
