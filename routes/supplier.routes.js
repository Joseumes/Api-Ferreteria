import { Router } from 'express';
import {
  getsupplierHandler,
  getsupplierHandlerByParam,
  postsupplierHandler,
  putsupplierHandler,
  deletesupplierHandler
} from '../controllers/supplier.controller.js';

const router = Router();

router.get('/', getsupplierHandler);
router.get('/:id', getsupplierHandlerByParam);
router.post('/', postsupplierHandler);
router.put('/:id', putsupplierHandler);
router.delete('/:id', deletesupplierHandler);

export default router;