module.exports = {
    mongo: {
        // uri: process.env.DB_URI || 'mongodb://127.0.0.1:27017/node-api-k259',
        uri: process.env.DB_URI || 'mongodb+srv://nguyenhuuanh:anhkk123@node-api-k259.mze7ozo.mongodb.net/node-api-k259?appName=node-api-k259',
    },
    redis: {
        username:process.env.REDIS_USERNAME || 'default',
        password:process.env.REDIS_PASSWORD || 't4ufstp5bAnLYJM5IkAj4TPE4e9r0cRD',
        host:process.env.REDIS_HOST ||'redis-13622.c44.us-east-1-2.ec2.redns.redis-cloud.com',
        port:process.env.REDIS_PORT ||13622,
    }
}