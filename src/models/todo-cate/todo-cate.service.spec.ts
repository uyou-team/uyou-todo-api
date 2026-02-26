import { Test, TestingModule } from '@nestjs/testing';
import { TodoCateService } from './todo-cate.service';

describe('TodoCateService', () => {
  let service: TodoCateService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TodoCateService],
    }).compile();

    service = module.get<TodoCateService>(TodoCateService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
