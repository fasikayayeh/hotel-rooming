import express from 'express';
import { getPopularRooms, getSimilarRooms, getPersonalizedRecommendations } from '../controllers/recommendationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/popular', getPopularRooms);
router.get('/similar/:roomId', getSimilarRooms);
router.get('/personalized', protect, getPersonalizedRecommendations);

export default router;
