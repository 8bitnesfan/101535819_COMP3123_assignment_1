import Employee from '../models/Employee.js';

export const getAllEmployees = async (req, res) => {
    const employees = await Employee.find();
    res.status(200).json(employees);
};

export const getEmployeeById = async (req, res) => {
    const { eid } = req.params;
    const employee = await Employee.findById(eid);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(employee);
};

export const createEmployee = async (req, res) => {
    const newEmployee = await Employee.create(req.body);
    res.status(201).json(newEmployee);
};

export const updateEmployee = async (req, res) => {
    const { eid } = req.params;
    const updated = await Employee.findByIdAndUpdate(eid, req.body, { new: true });
    res.status(200).json(updated);
};

export const deleteEmployee = async (req, res) => {
    const { eid } = req.params;
    await Employee.findByIdAndDelete(eid);
    res.status(204).send();
};
