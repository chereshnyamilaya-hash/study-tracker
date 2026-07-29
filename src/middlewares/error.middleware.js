const errorHandler = (err, req, res, next) => {
    console.log(err.stack)
    const contains = err.message.toLowerCase().includes('not found');
    if (err.message && contains) {
        return res.status(400).json({
            "timestamp": new Date().toISOString(),
            "message": err.message,
            "status": err.status,
            "path":`${req.path}`,
        })
    }
    return res.status(500).json({
        "timestamp": new Date().toISOString(),
        "message": err.message,
        "status": 500,
        "path": `${req.path}`,
    })
}

export default errorHandler;