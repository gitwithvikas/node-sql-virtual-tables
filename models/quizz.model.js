
const { DataTypes } = require("sequelize");
const db = require("../config/db");
const QuizMl = require("./quizzMl.model");

const Quiz = db.sequelize.define('Quiz', {
    id: {
        type: DataTypes.CHAR(36),
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
    },
    image: {
        type: DataTypes.STRING,
        defaultValue: null,
    },
    isFeatured: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    isPopular: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
}, {
    tableName: 'quizzes',
    timestamps: false, // Disable timestamps (createdAt, updatedAt)
});

module.exports = Quiz;

// Quiz.sync().then(() => {
//     console.log('quizzes Table!');
// }).catch(e => {
//     console.log(e);
// });
Quiz.hasMany(QuizMl, { foreignKey: 'quiz_id' });
QuizMl.belongsTo(Quiz, { foreignKey: 'quiz_id' });

// module.exports = Quiz;