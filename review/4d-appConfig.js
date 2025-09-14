const appConfig = {
  appName : "JavaApp",
  version : "2.0.0",
  addEndPoint : {
    login : "/api/login",
    register : "/api/register"
  },
  isProduction : false
}

console.log(appConfig.addEndPoint.login)