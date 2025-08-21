import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./hooks/useTodos";

function App() {
  const {
    todos,
    handleCompletedChange,
    addTodo,
    deleteTodo,
    deleteAllCompleted
  } = useTodos();

  return (
    <main className="py-10 bg-red-50 h-screen space-y-5 overflow-y-auto">
      <h1 className="text-3xl font-bold text-center text-black">Your Todos </h1>
      <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5 space-y-5">
        <AddTodoForm onSubmit={addTodo} />
        <TodoList todos={todos} onCompletedChange={handleCompletedChange} onDelete={deleteTodo} />
      </div>
      <TodoSummary todos={todos} deleteAllCompleted={deleteAllCompleted} />
    </main>
  )
}

export default App
