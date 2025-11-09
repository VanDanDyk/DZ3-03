import axios from "axios"

export const AtoZ_Sort = (arr) => {
    return arr.sort(function (a, b) {
        return a.content.localeCompare(b.content)
    })
}

export const ZtoA_Sort = (arr) => {
    return arr.sort(function (a, b) {
  return b.content.localeCompare(a.content)
})
}

export const Shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
return arr
}


export const Search = (arr,textFilt) => {
    return textFilt ? arr.filter((el) => el.content.includes(textFilt)) : []
}

export const AddTodo = (todos,newTodo) => {
  const newTodos = [...todos]
  axios.post('http://localhost:3001/todo', {content: newTodo})
  .then(() => {newTodos.push({content: newTodo})})
  .catch(() => {console.log('Что-то пошло не так при добавлении новой заметки');newTodos=todos})
  return newTodos
}

export const RemoveTodo = (todos,num) => {
  const newTodos = [...todos]
  axios.delete(`http://localhost:3001/todo/${todos[num]._id}`)
  newTodos.splice(num,1)
  return newTodos
}
