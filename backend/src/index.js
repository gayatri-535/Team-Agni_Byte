import dotenv from 'dotenv';
import http from 'node:http';
import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import complaintRoutes from './routes/complaintRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import { initSocketManager } from './sockets/socketManager.js';

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cookieParser());

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        data: { message: 'Green CSJMU AI backend is running' },
    });
});

app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/notifications', notificationRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
    });
});

const PORT = Number(process.env.PORT) || 3000;

const startServer = (port, attemptsLeft = 10) => {
    server.once('error', (error) => {
        if (error.code === 'EADDRINUSE' && attemptsLeft > 0) {
            const nextPort = port + 1;
            console.warn(`Port ${port} is in use, trying ${nextPort}...`);
            startServer(nextPort, attemptsLeft - 1);
            return;
        }

        console.error('Server failed to start:', error);
        process.exit(1);
    });

    server.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
};

connectDB()
    .then(() => {
        initSocketManager(server);
        startServer(PORT);
    })
    .catch((error) => {
        console.error('Failed to connect to MongoDB:', error);
        process.exit(1);
    });