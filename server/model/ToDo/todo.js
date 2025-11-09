import mongoose from 'mongoose'

const todoSchema = new mongoose.Schema({
	content: { type: String, unique: false, required: true },
})


export default mongoose.model('Todo', todoSchema)
