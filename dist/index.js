"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TodoItem_1 = require("./models/TodoItem");
const TodoList_1 = require("./services/TodoList");
const todoList = new TodoList_1.TodoList();
const todo1 = new TodoItem_1.TodoItem(1, "TypeScript tanulás");
const todo2 = new TodoItem_1.TodoItem(2, {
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
