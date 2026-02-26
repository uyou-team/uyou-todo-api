import { Prop, Schema } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";
import { Document } from "mongoose";

@Schema()
export class TodoCate extends Document {
  @Prop()
  @ApiProperty({
    description: 'user uid',
    example: '62cb74a816a2b7a2cd726964'
  })
  readonly uid: string

  @Prop()
  @ApiProperty({
    description: 'ToDo data'
  })
  readonly data?: string
}