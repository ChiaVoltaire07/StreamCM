import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { errorHandler } from './middlewares/errorHandler.js';
import authRoutes from './modules/auth/auth.routes.js';
import catalogRoutes from './modules/catalog/catalog.routes.js';
import uploadsRoutes from './modules/uploads/uploads.routes.js';
import moderationRoutes from './modules/moderation/moderation.routes.js';
import recommendationsRoutes from './modules/recommendations/recommendations.routes.js';
import playbackRoutes from './modules/playback/playback.routes.js';
import usersRoutes from './modules/users/users.routes.js';
import notificationsRoutes from './modules/notifications/notifications.routes.js';
import analyticsRoutes from './modules/analytics/analytics.routes.js';

const app = express();

// Middleware
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'streamcm-api',
    message: 'Backend is running'
  });
});

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/catalog', catalogRoutes);
app.use('/api/v1/uploads', uploadsRoutes);
app.use('/api/v1/moderation', moderationRoutes);
app.use('/api/v1/recommendations', recommendationsRoutes);
app.use('/api/v1/playback', playbackRoutes);
app.use('/api/v1/users', usersRoutes);
app.use('/api/v1/notifications', notificationsRoutes);
app.use('/api/v1/analytics', analyticsRoutes);

// Error handling
app.use(errorHandler);

export default app;