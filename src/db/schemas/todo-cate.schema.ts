import { SchemaFactory } from "@nestjs/mongoose";
import { TodoCate } from "src/interface/todo-cate.interface";

export const TodoCateSchema = SchemaFactory.createForClass(TodoCate)