import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { iResponse } from 'src/interface/response.interface';
import { TodoCate } from 'src/interface/todo-cate.interface';

const logger = new Logger('todo.service')

@Injectable()
export class TodoCateService {
  private response: iResponse
  constructor(@InjectModel('TODO_CATE_MODEL') private readonly todoCateModel: Model<TodoCate>){}

  public async getToDoCate (uid: string) {
    return this.todoCateModel.find({uid: uid}, {data: 1}).then(res => {
      if (res.length > 0) {
        return res[0]
      } else {
        this.response = {
          code: 500,
          msg: 'get todo cate data error'
        }
        throw this.response
      }
    }).catch(err => {
      logger.error(`uid: ${uid} - ${err.msg}`)
      return err
    })
  }

  public async toDoCateExist (uid: string) {
    return this.todoCateModel.find({uid: uid}).then(res => { 
      if (res.length === 0) {
        this.response = {
          code: 200,
          msg: 'can add todo data'
        }
        return this.response
      } else {
        this.response = {
          code: 500,
          msg: 'this todo cate data is exist',
          data: res
        }
        throw this.response
      }
    }).catch(err => {
      return err
    })
  }

  public async addToDoCate(todoCateData: TodoCate) {
    return new this.todoCateModel(todoCateData).save().then(res => {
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
      logger.error(`uid: ${todoCateData.uid} - add todo cate data error`)
      return this.response
    })
  }

  public async editToDoCate(todoCateData: TodoCate) {
    return this.todoCateModel.findOneAndUpdate({uid: todoCateData.uid}, {$set: todoCateData}).then(res => {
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
      logger.error(`uid: ${todoCateData.uid} - edit todo cate data error`)
      return this.response
    })
  }

  public async delToDoCate(uid: string) {
    return this.todoCateModel.findOneAndRemove({uid}).then(res => {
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
      logger.error('delete todo cate error')
      return this.response
    })
  }
}
