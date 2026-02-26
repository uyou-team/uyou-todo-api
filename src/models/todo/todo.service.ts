import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { iResponse } from 'src/interface/response.interface';
import { Todo } from 'src/interface/todo.interface';

const logger = new Logger('todo.service')

@Injectable()
export class TodoService {
  private response: iResponse
  constructor(@InjectModel('TODO_MODEL') private readonly todoModel: Model<Todo>) {}

  public async getToDo (uid: string) {
    return this.todoModel.find({uid: uid}, {data: 1}).then(res => {
      if (res.length > 0) {
        return res[0]
      } else {
        this.response = {
          code: 500,
          msg: 'get todo data error'
        }
        throw this.response
      }
    }).catch(err => {
      logger.error(`uid: ${uid} - ${err.msg}`)
      return err
    })
  }

  public async addToDo (todoData: Todo) {
    return new this.todoModel(todoData).save().then(res => {
      this.response = {
        code: 200,
        msg: 'success',
        data: res
      }
      return this.response
    }).catch(err => {
      this.response = {
        code: 500,
        msg: 'error',
        data: err
      }
      logger.error(`uid: ${todoData.uid} - add todo data error`)
      return this.response
    })
  }

  public async todoexist (uid: string) {
    return this.todoModel.find({uid: uid}).then(res => {
      if (res.length === 0) {
        this.response = {
          code: 200,
          msg: 'can add todo data'
        }
        return this.response
      } else {
        this.response = {
          code: 500,
          msg: 'this todo data is exist',
          data: res
        }
        throw this.response
      }
    }).catch(err => {
      return err
    })
  }

  public async editTodo(todo: Todo) {
    return this.todoModel.findOneAndUpdate({ uid: todo.uid }, { $set: todo }).then(res => {
      this.response = {
        code: 200,
        msg: 'success',
        data: res
      }
      return this.response
    }).catch(err => {
      this.response = {
        code: 500,
        msg: 'error',
        data: err
      }
      logger.error(`uid: ${todo.uid} - edit todo data error`)
      return this.response
    })
  }

  public async delTodo(uid: string) {
    return this.todoModel.findOneAndDelete({
      uid
    }).then(res => {
      this.response = {
        code: 200,
        msg: 'success',
        data: res
      }
      return this.response
    }).catch(err => {
      this.response = {
        code: 500,
        msg: 'error',
        data: err
      }
      logger.error('delete todo error')
      return this.response
    })
  }
}
