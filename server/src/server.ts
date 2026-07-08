import express from 'express';
import cors from 'cors';
import authRoutes from './modules/auth/auth.routes.js';
import catalogRoutes from './modules/catalog/catalog.routes.js';
import uploadsRoutes from './modules/uploads/uploads.routes.js';
import moderationRoutes from './modules/moderation/moderation.routes.js';
import recommendationsRoutes from './modules/recommendations/recommendations.routes.js';
import playbackRoutes from './modules/playback/playback.routes.js';

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'streamcm-api',
    message: 'Backend is running'
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/catalog', catalogRoutes);
app.use('/api/v1/uploads', uploadsRoutes);
app.use('/api/v1/moderation', moderationRoutes);
app.use('/api/v1/recommendations', recommendationsRoutes);
app.use('/api/v1/playback', playbackRoutes);

app.listen(port, () => {
  console.log(`StreamCM API listening on http://localhost:${port}`);
});
