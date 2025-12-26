const Issue = require('../models/Issue');
const { validationResult } = require('express-validator');
const fs = require('fs');
const path = require('path');

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private (Student)
exports.createIssue = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // Delete uploaded file if validation fails
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
      });
    }

    const { title, description, category, location, priority } = req.body;

    const issueData = {
      title,
      description,
      category,
      location,
      priority: priority || 'Medium',
      reportedBy: req.user.id,
    };

    // Add image path if uploaded
    if (req.file) {
      issueData.image = `/uploads/${req.file.filename}`;
    }

    const issue = await Issue.create(issueData);

    const populatedIssue = await Issue.findById(issue._id).populate(
      'reportedBy',
      'name email studentId'
    );

    res.status(201).json({
      success: true,
      data: populatedIssue,
    });
  } catch (error) {
    // Delete uploaded file if error occurs
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    next(error);
  }
};

// @desc    Get all issues (with filters)
// @route   GET /api/issues
// @access  Private
exports.getIssues = async (req, res, next) => {
  try {
    const { status, category, priority, page = 1, limit = 10 } = req.query;

    // Build query
    const query = {};

    // Students can only see their own issues
    if (req.user.role === 'student') {
      query.reportedBy = req.user.id;
    }

    // Apply filters
    if (status) query.status = status;
    if (category) query.category = category;
    if (priority) query.priority = priority;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const issues = await Issue.find(query)
      .populate('reportedBy', 'name email studentId')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Issue.countDocuments(query);

    res.status(200).json({
      success: true,
      count: issues.length,
      total,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: issues,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Private
exports.getIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reportedBy', 'name email studentId department')
      .populate('assignedTo', 'name email')
      .populate('remarks.addedBy', 'name role');

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found',
      });
    }

    // Students can only view their own issues
    if (
      req.user.role === 'student' &&
      issue.reportedBy._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this issue',
      });
    }

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update issue (Student - limited fields)
// @route   PUT /api/issues/:id
// @access  Private (Student - owner only)
exports.updateIssue = async (req, res, next) => {
  try {
    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found',
      });
    }

    // Only owner can update
    if (issue.reportedBy.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this issue',
      });
    }

    // Students can only update certain fields if issue is still open
    if (issue.status !== 'Open') {
      return res.status(400).json({
        success: false,
        message: 'Cannot update issue that is in progress or resolved',
      });
    }

    const { title, description, category, location, priority } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (category) updateData.category = category;
    if (location) updateData.location = location;
    if (priority) updateData.priority = priority;

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (issue.image) {
        const oldImagePath = path.join(__dirname, '..', issue.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      updateData.image = `/uploads/${req.file.filename}`;
    }

    issue = await Issue.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).populate('reportedBy', 'name email studentId');

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    next(error);
  }
};

// @desc    Delete issue
// @route   DELETE /api/issues/:id
// @access  Private (Owner or Admin)
exports.deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found',
      });
    }

    // Only owner or admin can delete
    if (
      issue.reportedBy.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this issue',
      });
    }

    // Delete associated image
    if (issue.image) {
      const imagePath = path.join(__dirname, '..', issue.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await issue.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Issue deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update issue status (Admin only)
// @route   PUT /api/issues/:id/status
// @access  Private (Admin)
exports.updateIssueStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status || !['Open', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid status',
      });
    }

    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found',
      });
    }

    const updateData = { status };

    // Set resolvedAt timestamp when marking as resolved
    if (status === 'Resolved') {
      updateData.resolvedAt = new Date();
    } else {
      updateData.resolvedAt = null;
    }

    issue = await Issue.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    })
      .populate('reportedBy', 'name email studentId')
      .populate('assignedTo', 'name email');

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add remark to issue (Admin only)
// @route   POST /api/issues/:id/remarks
// @access  Private (Admin)
exports.addRemark = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide remark text',
      });
    }

    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found',
      });
    }

    issue.remarks.push({
      text,
      addedBy: req.user.id,
    });

    await issue.save();

    issue = await Issue.findById(req.params.id)
      .populate('reportedBy', 'name email studentId')
      .populate('assignedTo', 'name email')
      .populate('remarks.addedBy', 'name role');

    res.status(200).json({
      success: true,
      data: issue,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get issue statistics (Admin only)
// @route   GET /api/issues/stats
// @access  Private (Admin)
exports.getStats = async (req, res, next) => {
  try {
    const stats = await Issue.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          open: {
            $sum: { $cond: [{ $eq: ['$status', 'Open'] }, 1, 0] },
          },
          inProgress: {
            $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] },
          },
          resolved: {
            $sum: { $cond: [{ $eq: ['$status', 'Resolved'] }, 1, 0] },
          },
        },
      },
    ]);

    const categoryStats = await Issue.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);

    const priorityStats = await Issue.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        overview: stats[0] || { total: 0, open: 0, inProgress: 0, resolved: 0 },
        byCategory: categoryStats,
        byPriority: priorityStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

