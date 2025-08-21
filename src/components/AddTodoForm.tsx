import { useState } from "react"

interface AddTodoFormProps{
    onSubmit: (title: string) => void;
}

export default function AddTodoForm({ onSubmit }: AddTodoFormProps) { 
    const [input, setInput] = useState("")

    function handelSubmit(e:React.FormEvent<HTMLFormElement>) { 
        e.preventDefault();

        if (!input.trim()) return;

        onSubmit(input.trim());
        setInput("");
    }
    
    return (
        <form className="flex" onSubmit={handelSubmit}>
            <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="What needs to be done?"
                className="border border-gray-300 rounded-md p-2 flex-1"
            />
            <button
                type="submit"
                className="bg-slate-900 text-white w-16 rounded-e-md px-4 hover:bg-slate-800"
            >
                Add
            </button>
        </form>
    )
}