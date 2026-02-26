import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { iResponse } from 'src/interface/response.interface';
import { User } from 'src/interface/user.interface';

const logger = new Logger('user.service') 

@Injectable()
export class UserService {
  private response: iResponse
  constructor(@InjectModel('USER_MODEL') private readonly userModel: Model<User>) {}

  private async findOneByUname(uname: string) {
    return this.userModel.find({
      uname
    })
  }

  public async login(user: User) {
    return this.userModel.find({
      uname: user.uname,
      passwd: user.passwd
    }, {_id: 1}).then((res: User[]) => {
      if (res.length !== 1) {
        this.response = {
          code: 500,
          msg: 'login error'
        }
        throw this.response
      } else {
        return res[0]
      }
    }).catch(err => {
      logger.error(`user: ${user.uname} - ${err.msg}`)
      return err
    })
  }

  public async register(user: User) {
    return this.findOneByUname(user.uname).then(res => {
      if (res.length > 0) {
        this.response = {
          code: 500,
          msg: 'this uname is exist'
        }
        throw this.response
      }
    }).then(async () => {
      try {
        const createUser = new this.userModel(user)
        this.response = {
          code: 200,
          msg: 'register success',
          data: await createUser.save()
        }
        return this.response
      } catch (error) {
        this.response = {
          code: 500,
          msg: 'register error'
        }
        throw this.response
      }
    }).catch(err => {
      logger.error(`user: ${user.uname} - ${err.msg}`)
      return err
    })
  }

  public async editPassword(user: User) {
    return this.userModel.find({
      uname: user.uname,
      passwd: user.passwd
    }, {_id: 1}).then(res => {
      if (res.length === 0) {
        this.response = {
          code: 501,
          msg: 'uname or password error',
        }
        throw this.response
      }
    }).then(async () => {
      try {
        const changePassword = this.userModel.findOneAndUpdate({ uname: user.uname }, {$set: { passwd: user.newPass }})
        this.response = {
          code: 200,
          msg: 'change password success',
          data: await changePassword
        }
        return this.response
      } catch (error) {
        this.response = {
          code: 500,
          msg: 'change password error'
        }
        throw this.response
      }
    }).catch(err => {
      logger.error(`user: ${user.uname} - ${err.msg}`)
      return err
    })
  }

  public async getAllUsers() {
    return this.userModel.find().then(res => {
      return res.length
    }).catch(err => {
      this.response = {
        code: 500,
        msg: `get users length error`,
        data: err
      }
      logger.error(this.response.msg)
      return this.response
    })
  }
}
