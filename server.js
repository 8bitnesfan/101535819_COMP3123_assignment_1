import express from 'express';
import mongoose from 'mongoose';
import userRoutes from './routes/user.js';
import empRoutes from './routes/employee.js';

const app = express();

app.use(express.json());

mongoose.connect('mongodb+srv://aidanrepchik_db_user:gIeye22XsfnaWUgH@cluster0.gvh8tkd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/v1/user', userRoutes);
app.use('/api/v1/emp', empRoutes);
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: false, message: 'Server error' });
});

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});