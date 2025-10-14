import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
    first_name: String,
    last_name: String,
    email: String,
    phone: String,
    job_title: String,
    salary: Number,
    date_of_joining: Date,
    department: String
}, {
    timestamps: true
});

const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;
