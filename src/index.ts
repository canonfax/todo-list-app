import { TodoItem } from "./models/TodoItem";
import { TodoList } from "./services/TodoList";
import { TodoContent } from "./utils/typeGuards";

const todoList = new TodoList<TodoContent>();


const todo1 = new TodoItem(1, "TypeScript tanulás");

const todo2 = new TodoItem(2, {
    message: "Projekt leadás",
    dueDate: new Date("2026-03-25")
});


todoList.addItem(todo1);
todoList.addItem(todo2);

console.log("---- LIST ITEMS ----");
todoList.listItems();

console.log("---- DELETE ITEM ----");
todoList.deleteItem(1);

console.log("---- LIST AFTER DELETE ----");
todoList.listItems();