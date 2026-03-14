"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoList = void 0;
const LogAddition_1 = require("../decorators/LogAddition");
const typeGuards_1 = require("../utils/typeGuards");
class TodoList {
    constructor() {
        this._items = new Map();
    }
    get items() {
        return this._items;
    }
    addItem(item) {
        this._items.set(item.id, item);
        console.log(`Elem hozzáadva: ${item.id}`);
    }
    listItems() {
        this._items.forEach((item) => {
            const content = item.content;
            if ((0, typeGuards_1.isDateTodo)(content)) {
                console.log(`${item.id}: ${content.message} (Due: ${content.dueDate})`);
            }
            else {
                console.log(`${item.id}: ${content}`);
            }
        });
    }
    deleteItem(id) {
        if (this._items.has(id)) {
            this._items.delete(id);
            console.log(`Elem törölve: ${id}`);
        }
        else {
            console.log(`Nincs ilyen ID: ${id}`);
        }
    }
}
exports.TodoList = TodoList;
__decorate([
    LogAddition_1.LogAddition
], TodoList.prototype, "addItem", null);
