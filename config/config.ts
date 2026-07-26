export const Config = {
    baseUrl: process.env.BASE_URL,
    defaultTimeout: Number(process.env.DEFAULT_TIMEOUT ?? 30000),
    environment: process.env.ENV ?? 'local',
};