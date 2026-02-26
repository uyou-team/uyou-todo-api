import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TodoCateSchema } from './schemas/todo-cate.schema';
import { TodoSchema } from './schemas/todo.schema';
import { UserSchema } from './schemas/user.schema';

const MONGO_MODELS = MongooseModule.forFeature([
  {
    name: 'USER_MODEL',
    schema: UserSchema,
    collection: 'users'
  },
  {
    name: 'TODO_MODEL',
    schema: TodoSchema,
    collection: 'tododatas'
  },
  {
    name: 'TODO_CATE_MODEL',
    schema: TodoCateSchema,
    collection: 'todocatedatas'
  }
])

@Global()
@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost:27017/todo'), MONGO_MODELS],
  exports: [MONGO_MODELS]
})
export class DbModule {}
