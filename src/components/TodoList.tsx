import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

interface TodoListProps {
    todos: Todo[];
    onCompletedChange: (id: number, completed: boolean) => void;
    onDelete: (id: number) => void;
}
export default function TodoList({ todos, onCompletedChange, onDelete }: TodoListProps) {
    const todosSorted = todos.sort((a, b) => {
        if (a.completed === b.completed) {
            return b.id - a.id; // Sort by id if completed status is the same
        }
        return a.completed ? 1 : -1; // Completed todos go to the end
    })

    return (
        <>
        <div className="space-y-2">
            {todosSorted.map(todo => (
                //<p key ={todo.id} className="text-lg">{todo.title}</p>
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onCompletedChange={onCompletedChange}
                    onDelete={onDelete}
                />
            ))}
            </div>
            {todos.length === 0 && (
                <p className="text-gray-500 text-center text-sm">No todos found</p>
            )}
        </>
    )
}