import express from 'express';
import { getAllCourse, getCourseId } from '../controllers/courseController.js';

const router = express.Router();

// ✅ Get All Courses
router.get('/all', async (req, res, next) => {
  try {
    await getAllCourse(req, res);
  } catch (error) {
    console.error('Error in /api/course/all:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch courses', error: error.message });
  }
});

// ✅ Get Single Course by ID
router.get('/:id', async (req, res, next) => {
  try {
    await getCourseId(req, res);
  } catch (error) {
    console.error(`Error in /api/course/${req.params.id}:`, error);
    res.status(500).json({ success: false, message: 'Failed to fetch course', error: error.message });
  }
});

export default router;
