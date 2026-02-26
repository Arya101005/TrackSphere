import { Router } from 'express';
import { register, login, getAllUsers } from '../controllers/userController';
import { verifyToken, verifyAdmin } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/users', verifyToken, verifyAdmin, getAllUsers);

export default router;
