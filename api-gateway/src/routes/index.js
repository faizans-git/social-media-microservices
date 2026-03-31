const proxy = require("express-http-proxy");
const services = require("../config/services");
const { createProxyOptions } = require("../config/proxyConfig");

const setupRoutes = (app) => {
  services.forEach(({ route, target, middlewares, config }) => {
    const proxyOptions = createProxyOptions(config);

    app.use(route, ...middlewares, proxy(target, proxyOptions));
  });
};

module.exports = setupRoutes;
