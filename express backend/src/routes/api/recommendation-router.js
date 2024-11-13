import express from 'express'

import { RecommendationController } from '../../controllers/recommendation-controller.js'

export const recommendationRouter = express.Router();
const controller = new RecommendationController();

recommendationRouter.get('/euclidean/:userId', controller.getMovieRecommendationsWithEuclidean);

recommendationRouter.get('/pearson/:userId', controller.getMovieRecommendationsWithPearson);
