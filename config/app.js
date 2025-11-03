module.exports = {
    serverPort: process.env.SERVER_PORT || 3000,
    prefixApiVersion: process.env.PREFIX_API_VERSION || '/api/v3',
    jwtAccessKey: process.env.JWT_ACCESS_KEY || "vietpro-access_key",
    jwtRefreshKey: process.env.JWT_REFRESH_KEY || "vietpro-refresh_key",
} 