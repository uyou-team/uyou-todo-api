import { Prop, Schema } from "@nestjs/mongoose";
import { Document } from 'mongoose';
import { ApiProperty } from "@nestjs/swagger";

@Schema()
export class User extends Document {
  @Prop()
  @ApiProperty({
    description: 'user name',
    example: 'user'
  })
  readonly uname: string

  @Prop()
  @ApiProperty({
    description: 'user password',
    example: '123456'
  })
  readonly passwd: string

  @Prop()
  @ApiProperty({
    description: 'user change passwd',
    example: '12344567'
  })
  readonly newPass?: string
}