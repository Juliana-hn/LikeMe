import { Router } from 'express'
import { getAllModels , createMod, updateLike, deleteMod } from '../controllers/controller.js'

const router = Router()

router.get('/posts', getAllModels);
router.post('/posts', createMod);
router.put('/posts/like/:id', updateLike);
router.delete('/posts/:id', deleteMod)

export default router