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
  // 1️⃣ Connect to DB and Cloudinary
  await connectDB();
  await connectCloudinary();

  const app = express();

  // 2️⃣ CORS configuration (full fix)
  const allowedOrigins = [
    'http://localhost:5173', 
    'https://lms-full-stack-client.vercel.app'
  ];

  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
      res.header('Access-Control-Allow-Origin', origin);
    }
    res.header(
      'Access-Control-Allow-Methods',
      'GET, POST, PUT, DELETE, PATCH, OPTIONS'
    );
    res.header(
      'Access-Control-Allow-Headers',
      'Origin, X-Requested-With, Content-Type, Accept, Authorization'
    );
    res.header('Access-Control-Allow-Credentials', 'true');

    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') return res.sendStatus(200);
    next();
  });

  // 3️⃣ Clerk middleware
  app.use(clerkMiddleware());

  // 4️⃣ Webhook routes (must handle raw body first)
  app.post('/stripe', express.raw({ type: 'application/json' }), stripeWebhooks);
  app.post('/clerk', express.json(), clerkWebhooks);

  // 5️⃣ JSON middleware for normal routes
  app.use(express.json());

  // 6️⃣ Routes
  app.get('/', (req, res) => res.send('API Working'));
  app.use('/api/educator', educatorRouter);
  app.use('/api/course', courseRouter);
  app.use('/api/user', userRouter);

  // 7️⃣ Start server
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
};

// Start server
startServer();
