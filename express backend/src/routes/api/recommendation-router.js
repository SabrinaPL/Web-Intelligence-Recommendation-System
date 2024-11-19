import express from 'express'

import { RecommendationController } from '../../controllers/recommendation-controller.js'

export const recommendationRouter = express.Router();
const controller = new RecommendationController();

recommendationRouter.get('/users/euclidean/:userId', controller.getUsersRecommendationsWithEuclidean);

recommendationRouter.get('/users/pearson/:userId', controller.getUsersRecommendationsWithPearson);

recommendationRouter.get('/movies/euclidean/:userId', controller.getMovieRecommendationsWithEuclidean);

recommendationRouter.get('/movies/pearson/:userId', controller.getMovieRecommendationsWithPearson);

recommendationRouter.get('/movies/item-based/:userId', controller.getMovieRecommendationsWithItemBased);
