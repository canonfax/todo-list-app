import { TodoItem } from "../models/TodoItem";
import { LogAddition } from "../decorators/LogAddition";
import { isDateTodo, TodoContent } from "../utils/typeGuards";

export class TodoList<T extends TodoContent> {
    private _items: Map<number, TodoItem<T>> = new Map();
    get items(): Map<number, TodoItem<T>> {
        return this._items;
    }

    @LogAddition
    addItem(item: TodoItem<T>): void {
        this._items.set(item.id, item);
        console.log(`Elem hozzáadva: ${item.id}`);
    }

    listItems(): void {
        this._items.forEach((item) => {
            const content = item.content;
            if (isDateTodo(content)) {
                console.log(
                    `${item.id}: ${content.message} (Due: ${content.dueDate})`
                );
            } else {
                console.log(`${item.id}: ${content}`);
            }
        });
    }

    deleteItem(id: number): void {
        if (this._items.has(id)) {
            this._items.delete(id);
            console.log(`Elem törölve: ${id}`);
        } else {
            console.log(`Nincs ilyen ID: ${id}`);
        }
    }
}