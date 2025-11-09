import express from 'express'
import { addPost, getAll, deletePost } from './controllers/postController.js'

const router = express.Router()
router.get('/todo', getAll)
router.post('/todo', addPost)
router.delete('/todo/:id', deletePost)

export default router
