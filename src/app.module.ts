import { Module } from '@nestjs/common';
import { Log4jsModule } from '@nestx-log4js/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DbModule } from './db/db.module';
import { UserModule } from './models/user/user.module';
import { TodoModule } from './models/todo/todo.module';
import { TodoCateModule } from './models/todo-cate/todo-cate.module';

@Module({
  imports: [
    DbModule,
    UserModule,
    Log4jsModule.forRoot(),
    TodoModule,
    TodoCateModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
