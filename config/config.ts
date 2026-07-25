export const Config = {
    baseUrl: process.env.BASE_URL ?? 'https://bonigarcia.dev/selenium-webdriver-java/index.html',
    defaultTimeout: Number(process.env.DEFAULT_TIMEOUT ?? 30000),
    environment: process.env.ENV ?? 'local',
};