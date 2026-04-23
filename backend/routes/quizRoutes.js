const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Create a new quiz (teacher/admin only)
router.post('/', authMiddleware, roleMiddleware('teacher', 'admin'), async (req, res) => {
  try {
    const { title, description, topic, grade, timeLimit, questions } = req.body;

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and at least one question'
      });
    }

    // Map frontend fields to model fields
    const gradeNum = grade ? parseInt(grade) : null;

    const quizData = {
      title,
      description: description || '',
      subject: topic || 'General',
      targetGrades: gradeNum ? [gradeNum] : [5, 6, 7, 8, 9, 10, 11, 12],
      quizType: req.body.quizType || 'assessment',
      difficulty: req.body.difficulty || 'Intermediate',
      timeLimit: timeLimit || 30,
      questions,
      createdBy: req.user._id,
      school: req.user.school
    };

    const quiz = await Quiz.create(quizData);

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      data: quiz
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// Get quizzes by grade
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { grade, quizType } = req.query;
    
    const filter = {};
    if (grade) {
      filter.targetGrades = parseInt(grade);
    }
    if (quizType) {
      filter.quizType = quizType;
    }

    if (req.user.role === 'student' && filter.quizType !== 'practice') {
      filter.school = req.user.school;
    }
    
    const quizzes = await Quiz.find(filter);
    
    res.status(200).json({
      success: true,
      data: quizzes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single quiz by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: quiz
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Submit quiz attempt
router.post('/:id/attempt', authMiddleware, async (req, res) => {
  try {
    const { score, answers } = req.body;
    
    // Here you can save attempt to database if needed
    // For now, just return success
    
    res.status(200).json({
      success: true,
      message: 'Quiz attempt recorded',
      data: { score, answers }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
