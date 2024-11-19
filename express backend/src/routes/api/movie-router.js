
import express from 'express'
import { MovieController } from '../../controllers/movie-controller.js'

export const movieRouter = express.Router()

const controller = new MovieController()

movieRouter.get('/', controller.getAllMovies)

