import { Router } from 'express';
import {
  getproductHandler,
  getproductHandlerByParam,
  postproductHandler,
  putproductHandler,
  deleteproductHandler
} from '../controllers/product.controller.js';

const router = Router();

router.get('/', getproductHandler);
router.get('/:id', getproductHandlerByParam);
router.post('/', postproductHandler);
router.put('/:id', putproductHandler);
router.delete('/:id', deleteproductHandler);

export default router;