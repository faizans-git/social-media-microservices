const validateToken = require("../middleware/authmiddleware");

const services = [
  {
    route: "/v1/auth",
    target: process.env.IDENTITY_SERVICE_URL,
    middlewares: [],
    config: {
      serviceName: "identity service",
      customHeaders: (opts) => {
        opts.headers["content-type"] = "application/json";
        return opts;
      },
    },
  },

  {
    route: "/v1/post",
    target: process.env.POST_SERVICE_URL,
    middlewares: [validateToken],
    config: {
      serviceName: "Post service",
      customHeaders: (opts, req) => {
        opts.headers["Content-Type"] = "application/json";
        opts.headers["x-user-id"] = req.user.userId;
        return opts;
      },
    },
  },

  {
    route: "/v1/media",
    target: process.env.MEDIA_SERVICE_URL,
    middlewares: [validateToken],
    config: {
      serviceName: "media service",
      customHeaders: (opts, req) => {
        opts.headers["x-user-id"] = req.user.userId;

        if (!req.headers["content-type"]?.startsWith("multipart/form-data")) {
          opts.headers["Content-Type"] = "application/json";
        }

        return opts;
      },
      extraOptions: {
        parseReqBody: false,
      },
    },
  },

  {
    route: "/v1/search",
    target: process.env.SEARCH_SERVICE_URL,
    middlewares: [validateToken],
    config: {
      serviceName: "search service",
      customHeaders: (opts, req) => {
        opts.headers["content-type"] = "application/json";
        opts.headers["x-user-id"] = req.user.userId;
        return opts;
      },
    },
  },
];

module.exports = services;
