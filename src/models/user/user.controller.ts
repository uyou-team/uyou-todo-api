import { Body, Controller, Post, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { User } from 'src/interface/user.interface';
import { UserService } from './user.service';

@Controller('/')
@ApiTags('User Controller')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('login')
  @ApiOperation({
    summary: 'user login'
  })
  async login (@Body() user: User) {
    return await this.userService.login(user)
  }

  @Post('register')
  @ApiOperation({
    summary: 'user register'
  })
  async register (@Body() user: User) {
    return await this.userService.register(user)
  }

  @Post('editpasswd')
  @ApiOperation({
    summary: 'change user password'
  })
  async changePassword (@Body() user:User) {
    return await this.userService.editPassword(user)
  }

  @Get('allusers')
  @ApiOperation({
    summary: 'get all users'
  })
  async getAllUsers () {
    return await this.userService.getAllUsers()
  }
}
