/**
 * Input Validation Middleware
 * Validates request body for task/user endpoints
 */

const validateTaskInput = (req, res, next) => {
  const { title, type } = req.body;

  // Validate title
  if (!title || title.trim().length === 0) {
    return res.status(400).json({
      error: 'Title is required and cannot be empty',
      code: 'MISSING_TITLE'
    });
  }

  if (title.length > 200) {
    return res.status(400).json({
      error: 'Title must be 200 characters or less',
      code: 'TITLE_TOO_LONG'
    });
  }

  // Validate type
  const validTypes = ['bug', 'feature', 'refactor', 'research'];
  if (type && !validTypes.includes(type.toLowerCase())) {
    return res.status(400).json({
      error: `Invalid task type. Must be one of: ${validTypes.join(', ')}`,
      code: 'INVALID_TYPE'
    });
  }

  // Optional: Validate priority if provided
  if (req.body.priority) {
    const validPriorities = ['low', 'medium', 'high', 'critical'];
    if (!validPriorities.includes(req.body.priority.toLowerCase())) {
      return res.status(400).json({
        error: `Invalid priority. Must be one of: ${validPriorities.join(', ')}`,
        code: 'INVALID_PRIORITY'
      });
    }
  }

  // Optional: Validate status if provided
  if (req.body.status) {
    const validStatuses = ['pending', 'active', 'completed', 'archived'];
    if (!validStatuses.includes(req.body.status.toLowerCase())) {
      return res.status(400).json({
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        code: 'INVALID_STATUS'
      });
    }
  }

  // Optional: Validate description length
  if (req.body.description && req.body.description.length > 2000) {
    return res.status(400).json({
      error: 'Description must be 2000 characters or less',
      code: 'DESCRIPTION_TOO_LONG'
    });
  }

  // Validation passed
  next();
};

const validateUserInput = (req, res, next) => {
  const { email, name } = req.body;

  // Validate email
  if (!email || email.trim().length === 0) {
    return res.status(400).json({
      error: 'Email is required',
      code: 'MISSING_EMAIL'
    });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'Invalid email format',
      code: 'INVALID_EMAIL'
    });
  }

  // Validate name
  if (!name || name.trim().length === 0) {
    return res.status(400).json({
      error: 'Name is required',
      code: 'MISSING_NAME'
    });
  }

  if (name.length > 100) {
    return res.status(400).json({
      error: 'Name must be 100 characters or less',
      code: 'NAME_TOO_LONG'
    });
  }

  next();
};

module.exports = {
  validateTaskInput,
  validateUserInput
};
