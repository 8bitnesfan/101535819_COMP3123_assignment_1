import express from 'express';
import {getAllEmployees,getEmployeeById,createEmployee,updateEmployee,deleteEmployee}
    from '../controllers/employeeController.js';

const router = express.Router();

router.get('/employees', getAllEmployees);
router.get('/employees/:eid', getEmployeeById);
router.post('/employees', createEmployee);
router.put('/employees/:eid', updateEmployee);
router.delete('/employees/:eid', deleteEmployee);

export default router;
