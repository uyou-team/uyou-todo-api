import { Test, TestingModule } from '@nestjs/testing';
import { TodoCateController } from './todo-cate.controller';

describe('TodoCateController', () => {
  let controller: TodoCateController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TodoCateController],
    }).compile();

    controller = module.get<TodoCateController>(TodoCateController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
