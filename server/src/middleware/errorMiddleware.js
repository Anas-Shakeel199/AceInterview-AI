const errorMiddleware = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    console.error("=================================");
    console.error("ERROR");
    console.error("=================================");
    console.error("Message:", message);

    if (err.errors?.length) {
        console.error("Errors:", err.errors);
    }

    return res.status(statusCode).json({
        success: false,
        message,
        errors: err.errors || [],
    });
};

export default errorMiddleware;