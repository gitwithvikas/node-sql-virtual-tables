
const express = require('express');
const router = express.Router();
const quizzController = require('../controllers/quizz.contoller');

router.get('/', quizzController.getAllQuizzes);
router.get('/:quizId', quizzController.getOneQuiz);
router.post('/', quizzController.addQuiz);
router.put('/:quizId', quizzController.updateQuiz);

module.exports = router;