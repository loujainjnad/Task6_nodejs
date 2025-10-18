const config = {
    port: process.env.PORT || 3000,
    environment: process.env.NODE_ENV || 'development',
    cors: {
        origin: process.env.CORS_ORIGIN || '*',
        credentials: true
    },
    morgan: {
        format: process.env.MORGAN_FORMAT || 'combined'
    }
};

module.exports = config;