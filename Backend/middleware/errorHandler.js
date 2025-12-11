// const errorHandler = (err, req, res, next) => {
//     // console.log("RRR",err.stack)
//     const statusCode = res.status === 200 ? 500 : res.statusCode

//     res.status(statusCode)
//     .json({
//         message: err.message,
//         stack: process.env.NODE_ENV === "production" ? null : err.stack
//     })
// }

// module.exports = errorHandler

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  console.log("Error:", err.stack)
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
 module.exports = errorHandler