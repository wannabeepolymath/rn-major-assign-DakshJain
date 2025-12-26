const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  createIssue,
  getIssues,
  getIssue,
  updateIssue,
  deleteIssue,
  updateIssueStatus,
  addRemark,
  getStats,
} = require('../controllers/issueController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Validation rules
const issueValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot be more than 100 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 1000 })
    .withMessage('Description cannot be more than 1000 characters'),
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(['Electrical', 'Water', 'Internet', 'Infrastructure'])
    .withMessage('Invalid category'),
];

// All routes require authentication
router.use(protect);

// Stats route (Admin only) - must be before /:id route
router.get('/stats', authorize('admin'), getStats);

// CRUD routes
router
  .route('/')
  .get(getIssues)
  .post(upload.single('image'), issueValidation, createIssue);

router
  .route('/:id')
  .get(getIssue)
  .put(upload.single('image'), updateIssue)
  .delete(deleteIssue);

// Admin routes
router.put('/:id/status', authorize('admin'), updateIssueStatus);
router.post('/:id/remarks', authorize('admin'), addRemark);

module.exports = router;

