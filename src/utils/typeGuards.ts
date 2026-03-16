export type TodoContent = 
    | string
    | { message: string; dueDate: Date };

export function isDetailedTodo(
    content: TodoContent
): content is { message: string; dueDate: Date } {

    return typeof content === "object" && "message" in content;
}