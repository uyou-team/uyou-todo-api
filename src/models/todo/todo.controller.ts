import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Todo } from 'src/interface/todo.interface';
import { TodoService } from './todo.service';

@Controller('/')
@ApiTags('ToDo Controller')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post('gettodo')
  @ApiOperation({
    summary: 'get user todo data'
  })
  async getToDo(@Body() user: Todo) {
    const uid: string = user.uid
    return await this.todoService.getToDo(uid)
  }

  @Post('addtodo')
  @ApiOperation({
    summary: 'add user todo data'
  })
  async addToDo(@Body() todoData: Todo) {
    return await this.todoService.addToDo(todoData)
  }

  @Get('todoexist')
  @ApiOperation({
    summary: 'get todo data is exist'
  })
  async todoExist(@Query() query) {
    return await this.todoService.todoexist(query.uid)
  }

  @Post('edittodo')
  @ApiOperation({
    summary: 'edit todo data'
  })
  async editTodo(@Body() todoData: Todo) {
    return this.todoService.editTodo(todoData)
  }

  @Post('deltodo')
  @ApiOperation({
    summary: 'delete todo data'
  })
  async delTodo(@Body() user: Todo) {
    const uid: string = user.uid
    return await this.todoService.delTodo(uid)
  }
}
