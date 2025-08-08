import { Router } from 'express';
import {
  getemployeesHandler,
  getemployeesHandlerByParam,
  postemployeesHandler,
  putemployeesHandler,
  deleteemployeesHandler
} from '../controllers/employee.controller.js';

const router = Router();

router.get('/', getemployeesHandler);
router.get('/:id', getemployeesHandlerByParam);
router.post('/', postemployeesHandler);
router.put('/:id', putemployeesHandler);
router.delete('/:id', deleteemployeesHandler);

export default router;