import { Router } from 'express'
import { getAllModels , createMod } from '../controllers/controller.js'

const router = Router()

router.get('/posts', getAllModels);
router.post('/posts', createMod);

export default router