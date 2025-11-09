import { create } from 'zustand'
import { AtoZ_Sort, Shuffle, ZtoA_Sort, Search,AddTodo,RemoveTodo} from '../utils/SortFuncs.js'

export const useToDos = create((set) => ({
    todos: [],
    searchTodos: [],
    setTodos: (todos) => set({ todos }),
    clearTodos: () => set({ todos: [] }),
    AtoZ_Sort: (todos) => set({todos: AtoZ_Sort(todos)}),
    ZtoA_Sort: (todos) => set({todos: ZtoA_Sort(todos)}),
    Shuffle: (todos) => set({todos: Shuffle(todos)}),
    RemoveTodo: (todos,num) => set({todos: RemoveTodo(todos,num)}),
    AddTodo: (todos,newTodo) => set({todos: AddTodo(todos,newTodo)}),
    Search: (todos,filter) => set({searchTodos: Search(todos,filter)})
}))