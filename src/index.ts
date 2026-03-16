import { TodoItem } from "./models/todoItem";
import { TodoList } from "./services/todoList";
import { isDetailedTodo, TodoContent } from "./utils/typeGuards";

const todoList = new TodoList<TodoContent>();

const todo1 = new TodoItem(1, "TypeScript tanulás");

const todo2 = new TodoItem(2, {
    message: "Project leadás",
    dueDate: new Date()
});

todoList.addItem(todo1);
todoList.addItem(todo2);

todoList.listItems();

function printTodo(item: TodoItem<TodoContent>) {

    const content = item.content;

    if (isDetailedTodo(content)) {
        console.log(content.message);
        console.log(content.dueDate);
    } else {
        console.log(content);
    }
}

printTodo(todo1);
printTodo(todo2);