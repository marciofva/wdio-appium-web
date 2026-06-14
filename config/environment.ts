type Environment = 'qa'

const environment: Environment = (process.env.ENV as Environment) || 'qa'

console.log(`---> Running tests on environment: ${environment}`)

const configs = {
    qa: {
        baseUrl: 'https://automationexercise.com',
        apiUrl: 'https://automationexercise.com/api',
    },
}

export const configEnv = configs[environment]
