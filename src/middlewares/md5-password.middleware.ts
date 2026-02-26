import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction } from 'express';
import md5 from 'src/util/md5';

@Injectable()
export class Md5PasswordMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    let userPassword = req.body['passwd']
    let userNewPassword = req.body['newPass']
    userPassword = md5(userPassword)
    if (req.body['newPass']) {
      userNewPassword = md5(userNewPassword)
      req.body['newPass'] = userNewPassword
    }
    req.body['passwd'] = userPassword
    next();
  }
}
