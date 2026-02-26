import { Module } from '@nestjs/common';
import { TodoCateController } from './todo-cate.controller';
import { TodoCateService } from './todo-cate.service';

@Module({
  controllers: [TodoCateController],
  providers: [TodoCateService]
})
export class TodoCateModule {}
