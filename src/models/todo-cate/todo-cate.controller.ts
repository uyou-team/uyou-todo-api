import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { TodoCate } from 'src/interface/todo-cate.interface';
import { TodoCateService } from './todo-cate.service';

@Controller('/')
@ApiTags('ToDo Cate Controller')
export class TodoCateController {
  constructor(private readonly todoCateService: TodoCateService) {}

  @Post('gettodocate')
  @ApiOperation({
    summary: 'get user todo cate'
  })
  async getToDoCate(@Body() user: TodoCate) {
    const uid = user.uid
    return await this.todoCateService.getToDoCate(uid)
  }

  @Get('todocateexist')
  @ApiOperation({
    summary: 'get todo cate data is exist'
  })
  async todoCateExist(@Query() query) {
    return await this.todoCateService.toDoCateExist(query.uid)
  }

  @Post('addtodocate')
  @ApiOperation({
    summary: 'add user todo cate'
  })
  async addToDoCate(@Body() todoCataData: TodoCate) {
    return await this.todoCateService.addToDoCate(todoCataData)
  }

  @Post('edittodocate')
  @ApiOperation({
    summary: 'edit todo cate data'
  })
  async editToDoCate(@Body() todoCateData: TodoCate) {
    return await this.todoCateService.editToDoCate(todoCateData)
  }

  @Post('deltodocate')
  @ApiOperation({
    summary: 'delete todo cate data'
  })
  async delToDoCate(@Body() user: TodoCate) {
    const uid= user.uid
    return await this.todoCateService.delToDoCate(uid)
  }
}
