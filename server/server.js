import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/mongodb.js';
import connectCloudinary from './configs/cloudinary.js';
import userRouter from './routes/userRoutes.js';
import { clerkMiddleware } from '@clerk/express';
import { clerkWebhooks, stripeWebhooks } from './controllers/webhooks.js';
import educatorRouter from './routes/educatorRoutes.js';
import courseRouter from './routes/courseRoute.js';

const startServer = async () => {
  try {
    // 1️⃣ Connect to DB and Cloudinary
    await connectDB();
    await connectCloudinary();

    const app = express();

    // 2️⃣ CORS configuration - FIXED: Added localhost:5174
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:5174', // ← ADD THIS LINE
      'https://lms-full-stack-client.vercel.app'
    ];

    app.use(
      cors({
        origin: function (origin, callback) {
          // Allow requests with no origin (like mobile apps or curl)
          if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error('Not allowed by CORS'));
          }
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization'],
        credentials: true,
      })
    );

    // 3️⃣ Clerk middleware
    app.use(clerkMiddleware());

    // 4️⃣ Webhooks (must come before express.json for raw body)
    app.post('/stripe', express.raw({ type: 'application/json' }), stripeWebhooks);
    app.post('/clerk', express.json(), clerkWebhooks);

    // 5️⃣ JSON middleware for normal routes
    app.use(express.json());

    // 6️⃣ Routes
    app.get('/', (req, res) => res.send('✅ API Working'));
    app.use('/api/educator', educatorRouter);
    app.use('/api/course', courseRouter);
    app.use('/api/user', userRouter);

    // 7️⃣ Global error handler (optional)
    app.use((err, req, res, next) => {
      console.error('🔥 Server Error:', err.message);
      res.status(500).json({ error: err.message });
    });

    // 8️⃣ Start server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (error) {
    console.error('❌ Failed to start server:', error);
  }
};

// Start server
startServer();