const errorMiddleware = (err, req, res, next) => {
  const StatusCode = err.StatusCode || 500;
  const errorMessage = err.Message || "Internal Server Error";
  return res.status(StatusCode).send({ success: false, message: errorMessage });
};
export default errorMiddleware;
