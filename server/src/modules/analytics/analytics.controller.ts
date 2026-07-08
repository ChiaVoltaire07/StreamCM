import type { Request, Response } from 'express';
import { getVideoAnalytics, getAllVideoAnalytics, getUserAnalytics, getTrendingVideos } from './analytics.service.js';

export function getVideoAnalyticsController(req: Request, res: Response) {
  try {
    const { videoId } = req.params;
    const analytics = getVideoAnalytics(videoId);
    
    if (!analytics) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Video analytics not found' } });
    }
    
    res.json({ data: analytics, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'ANALYTICS_ERROR', message: 'Failed to fetch video analytics' } });
  }
}

export function getAllVideoAnalyticsController(req: Request, res: Response) {
  try {
    const analytics = getAllVideoAnalytics();
    res.json({ data: analytics, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'ANALYTICS_ERROR', message: 'Failed to fetch analytics' } });
  }
}

export function getUserAnalyticsController(req: Request, res: Response) {
  try {
    const userId = (req as any).user?.id || 'user-1';
    const analytics = getUserAnalytics(userId);
    
    if (!analytics) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'User analytics not found' } });
    }
    
    res.json({ data: analytics, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'ANALYTICS_ERROR', message: 'Failed to fetch user analytics' } });
  }
}

export function getTrendingVideosController(req: Request, res: Response) {
  try {
    const limit = Number(req.query.limit) || 10;
    const trending = getTrendingVideos(limit);
    res.json({ data: trending, meta: { ok: true } });
  } catch (error) {
    res.status(500).json({ error: { code: 'ANALYTICS_ERROR', message: 'Failed to fetch trending videos' } });
  }
}