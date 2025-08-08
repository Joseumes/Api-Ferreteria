import { Router } from 'express';
import {
  getsalesHandler,
  getsalesHandlerByParam,
  postsalesHandler,
  putsalesHandler,
  deletesalesHandler
} from '../controllers/sales.controller.js';

const router = Router();

router.get('/', getsalesHandler);
router.get('/:id', getsalesHandlerByParam);
router.post('/', postsalesHandler);
router.put('/:id', putsalesHandler);
router.delete('/:id', deletesalesHandler);

export default router;