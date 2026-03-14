"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoItem = void 0;
class TodoItem {
    constructor(id, content) {
        this._id = id;
        this._content = content;
    }
    get id() {
        return this._id;
    }
    set id(value) {
        if (value <= 0) {
            throw new Error("Az azonosítónak pozitívnak kell lennie.");
        }
        this._id = value;
    }
    get content() {
        return this._content;
    }
    set content(value) {
        this._content = value;
    }
}
exports.TodoItem = TodoItem;
