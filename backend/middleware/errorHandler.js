module.exports = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Internal server error';
  let errors;
  if (err.name === 'ValidationError') {
    status = 400;
    message = 'Validation failed';
    errors = Object.values(err.errors).map((e) => e.message);
  } else if (err.code === 11000) {
    status = 409;
    const field = Object.keys(err.keyValue || {})[0] || 'value';
    message = field === 'email' ? 'Email already registered' : `Duplicate value: ${field} already exists`;
  } else if (err.name === 'CastError') {
    status = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON body';
  } else if (status === 500) {
    console.error(err);
    message = 'Internal server error';
  }
  const body = { success: false, message };
  if (errors) body.errors = errors;
  res.status(status).json(body);
};
