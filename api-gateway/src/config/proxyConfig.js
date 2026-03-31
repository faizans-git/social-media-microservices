const logger = require("../utils/logger");

const baseProxyOptions = {
  proxyReqPathResolver: (req) => {
    return req.originalUrl.replace(/^\/v1/, "/api");
  },

  proxyErrorHandler: (err, res, next) => {
    logger.error("Proxy error", err);
    res.status(500).json({
      message: "Internal server error",
      err,
    });
  },
};

const createProxyReqDecorator = (customLogic) => {
  return (proxyReqOpts, srcReq) => {
    if (customLogic) {
      proxyReqOpts = customLogic(proxyReqOpts, srcReq);
    }
    return proxyReqOpts;
  };
};

const createUserResDecorator = (serviceName) => {
  return (proxyRes, proxyResData) => {
    logger.info(
      `Response received from ${serviceName}: ${proxyRes.statusCode}`,
    );
    return proxyResData;
  };
};

const createProxyOptions = ({
  serviceName,
  customHeaders,
  extraOptions = {},
}) => {
  return {
    ...baseProxyOptions,
    proxyReqOptDecorator: createProxyReqDecorator(customHeaders),
    userResDecorator: createUserResDecorator(serviceName),
    ...extraOptions,
  };
};

module.exports = {
  createProxyOptions,
};
