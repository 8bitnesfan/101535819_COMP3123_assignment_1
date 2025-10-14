import express from 'express';
import { signupUser, loginUser } from '../controllers/userController.js';
import { validateSignup } from '../middleware/validators.js';

const router = express.Router();

router.post('/signup', signupUser);
router.post('/login', loginUser);
router.post('/signup', validateSignup, signupUser);

export default router;
