const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleTimeString ()}`);
    next(); //  ← zaroori hai! Warna request aage nahi jaayegi
};

module.exports = logger;