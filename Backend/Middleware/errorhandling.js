const notfound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);

    res.status(404); // set status code before sending error
    next(error);
};

const errormiddleware = (err, req, res, next) => {

    // if status code is still 200, change it to 500
    const statusCode = res.statusCode && res.statusCode !== 200
        ? res.statusCode
        : 500;

    let message = err.message;

    // mongoose invalid ObjectId error
    if (err.name === "CastError") {
        message = "Resource Not Found";
    }

    res.status(statusCode).json({
        message,
        stack: process.env.NODE_ENV === "production"
            ? null
            : err.stack,
    });
};

export { notfound, errormiddleware };