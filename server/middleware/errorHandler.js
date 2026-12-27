export default (err, req, res, next) => {
  const badInput = err.name === 'ValidationError' || err.name === 'MulterError';
  res.status(err.status || (badInput ? 400 : 500)).json({ message: err.message });
};