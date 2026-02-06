const { DataTypes } = require("sequelize");
const db = require("../config/db");

const QuizView = db.sequelize.define('QuizView', {
    id: {
      type: DataTypes.CHAR(36),
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true,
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
    tableName: 'quizzes_view',
    timestamps: false, // Disable timestamps (createdAt, updatedAt)
  });
  
module.exports = QuizView;

// Quiz.sync().then(() => {
//     console.log('quizzes Table!');
// }).catch(e => {
//     console.log(e);
// });

