import Todo from '../model/ToDo/todo.js'
export const getAll = async (req, res) => {
  try {
    const posts = await Todo.find()
    res.status(200).json(posts)
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Что-то пошло не так при получении постов' })
  }
}

export const addPost = async (req, res) => {
  try {
    const {
      content
    } = req.body
    const post = await Todo.create({
      content: content
    })
    res.status(201).json(post)
  } catch (err) {
    res
      .status(500)
      .json({ message: `Что-то пошло не так при добавлении поста ${err}` })
  }
}

export const deletePost = async (req, res) => {
  try {
    const TodoId = req.params.id
    console.log(TodoId)
    const post = await Todo.findByIdAndDelete(TodoId)
    res.status(201).json(post)
  } catch (err) {
    res
      .status(500)
      .json({ message: `Что-то пошло не так при удалении поста ${err}` })
  }
}
