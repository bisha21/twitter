import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/user.routes.js';

import connectDB from './database.js';

const app = express();
dotenv.config();
connectDB();





app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.send('Server Run sucessfully ');
});

// app.use('/api/v1/products', productRoutes)
app.use('/api/v1/auth', userRoutes)


app.use((err, req, res, next) => {
    console.error("Error:", err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Something went wrong",
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
