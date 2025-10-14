import { check } from 'express-validator';

export const validateSignup = [
    check('username').notEmpty(),
    check('email').isEmail(),
    check('password').isLength({ min: 4 })
];
