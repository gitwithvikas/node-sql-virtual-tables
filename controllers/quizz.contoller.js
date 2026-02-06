const Quiz = require('../models/quizz.model.js');
const QuizMl = require('../models/quizzMl.model.js');
const QuizView = require('../models/quizzView.model.js');


const DEFAULT_LANG_ID = 13;
const DEFAULT_USER_ROLE = 1;




exports.getAllQuizzes = async (req, res) => {
    try {
        const lang = req.query?.lang_id ? req.query.lang_id : DEFAULT_LANG_ID;
        const userRole = req.query?.user_role ? req.query.user_role : DEFAULT_USER_ROLE;
        console.log(userRole)
        const quizDataCondition = userRole ? {} : { language_id: lang };
        const quizzes = await QuizView.findAll({
          where: quizDataCondition,
            raw:true
        });
        console.log()
        const today = new Date();
        // const competition = await Competition.findAll({
        //     where: {
        //         start_date_time: {
        //             [Op.gte]: new Date()
        //         }
        //       }
        // });
        return res.status(200).json({
            message: 'Quizzes!',
            data: quizzes.map(question => ({ ...question, image: process.env.FILE_BASE_URL + question.image })),
            // competition: competition
        });
    } catch (e) {
        console.log(e)
        return res.status(500).json({ error: 'Server Problem!' });
    }
}



exports.getOneQuiz = async (req, res) => {
    try {
        const { quizId } = req.params;
        const lang = req.query?.lang_id ? req.query.lang_id : DEFAULT_LANG_ID
        // const quiz = await Quiz.findByPk(quizId);
        // const quizData = await Quiz.findOne({
        //     where: { quiz_id: quizId },
        //     include: QuizMl, // Include the associated QuizMl data
        //   });

        const quiz = await QuizView.findOne({
          where: {
             id: quizId,
             language_id: lang
            },
            raw: true
        });

        // console.log("GET Quiz ", quiz);

        if (!quiz) {
            return res.status(400).json({ error: 'Quiz not found!' });
        }

        return res.status(200).json({
            message: 'Quiz!',
            data: {
                ...quiz,
                image: process.env.FILE_BASE_URL + quiz.image
            }
        });
    } catch (e) {
        console.log(e)
        return res.status(500).json({ error: 'Server Problem!' });
    }
}





exports.addQuiz = async (req, res) => {
    console.log("Inside Add Quiz");
    try {
        // req.body.languageId = 1;
        // console.log("req.bodey ", req.body);
        const { name, description, image, isFeatured, isPopular, languageId } = req.body;

        if (!languageId) {
            return res.status(400).json({ error: 'Language is required!' });
        } else if (!name) {
            return res.status(400).json({ error: 'Name is required!' });
        }

        const quiz = await Quiz.create({
            isFeatured: isFeatured ? isFeatured : false,
            isPopular: isPopular ? isPopular : false
        });

        const quizId = quiz.id;

        // check for Quiz ID is successfully obtained
        if (!quizId) {
            return res.status(500).json({ error: 'Quiz is not created, Server Error!.' });
        } else {
            // QuizMl instance
            const quizMl = await QuizMl.create({
                quiz_id: quizId ? quizId : null,
                name: name ? name : null,
                description: description ? description : null,
                language_id: languageId,
            });

            // check if QuizMl is saved successfully
            if (!quizMl) {
                await Quiz.destroy({ where: { id: quizId } });
                return res.status(500).json({ error: 'Quiz is not created, Server Error!.' });
            }
        }
        if (image) {
            const fullPath = quiz.id + "/" + quiz.id
            const getFileUrl = await utils.uploadImageLocally(image, fullPath)
            await quiz.update({
                image: getFileUrl.Location
            })
        }
        return res.status(200).json({
            message: 'Quiz added!',
            data: quiz
        });
    } catch (e) {
        console.log(e)
        return res.status(500).json({ error: 'Server Problem!' });
    }
}



exports.getOneQuiz = async (req, res) => {
    try {
        const { quizId } = req.params;
        const lang = req.query?.lang_id ? req.query.lang_id : DEFAULT_LANG_ID
        // const quiz = await Quiz.findByPk(quizId);
        // const quizData = await Quiz.findOne({
        //     where: { quiz_id: quizId },
        //     include: QuizMl, // Include the associated QuizMl data
        //   });

        const quiz = await QuizView.findOne({
          where: {
             id: quizId,
             language_id: lang
            },
            raw: true
        });

        // console.log("GET Quiz ", quiz);

        if (!quiz) {
            return res.status(400).json({ error: 'Quiz not found!' });
        }

        return res.status(200).json({
            message: 'Quiz!',
            data: {
                ...quiz,
                image: process.env.FILE_BASE_URL + quiz.image
            }
        });
    } catch (e) {
        console.log(e)
        return res.status(500).json({ error: 'Server Problem!' });
    }
}


exports.updateQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.update(req.body, {
            where: {
                id: req.params.id,
            },
        });
        res.status(200).json(quiz);
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error' });
    }
};