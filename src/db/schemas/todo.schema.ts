import { SchemaFactory } from "@nestjs/mongoose";
import { Todo } from "src/interface/todo.interface";

export const TodoSchema = SchemaFactory.createForClass(Todo)