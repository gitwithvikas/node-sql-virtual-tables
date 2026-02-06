const { DataTypes } = require("sequelize");
const db = require("../config/db");
const QuizMl= db.sequelize.define('QuizMl', {
    id: {
      type: DataTypes.CHAR(36),
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
    },
    quiz_id: {
      type: DataTypes.CHAR(36),
      allowNull: false,
    },
    language_id: {
      type: DataTypes.TINYINT,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
  }, {
    tableName: 'quizzes_ml',
    timestamps: false, // Disable timestamps (createdAt, updatedAt)
  });

module.exports = QuizMl;
// Define association
// QuizMl.belongsTo(Quiz, { foreignKey: 'quiz_id' });
  
// Quiz.sync().then(() => {
//     console.log('quizzes Table!');
// }).catch(e => {
//     console.log(e);
// });

// module.exports = QuizMl;