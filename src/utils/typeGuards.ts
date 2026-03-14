export type TexTodo = string;

export type DateTodo = {
    message: string;
    dueDate: Date;
};

export type TodoContent = TexTodo | DateTodo;

export function isDateTodo(content: TodoContent): content is DateTodo {
    return (content as DateTodo).dueDate !==undefined;
}