export class TodoItem<T> {
    
    private _id: number;
    private _content: T;

    constructor(id: number, content: T) {
        this._id = id;
        this._content = content;
    }

    get id(): number {
        return this._id;
    }

    set id(value: number) {
        if (value <= 0) {
            throw new Error("Az azonosítónak pozitívnak kell lennie.");
        }
        this._id = value;
    }

    get content(): T {
        return this._content;
    }

    set content(value: T) {
        this._content = value;
    }
}