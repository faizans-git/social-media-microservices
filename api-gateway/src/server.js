require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const { rateLimiter } = require("./middleware/Ratelimiter");
const errorHandler = require("./middleware/errorHandler");
const logger = require("./utils/logger");

const setupRoutes = require("./routes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(rateLimiter);

setupRoutes(app);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`API Gateway running on: ${PORT}`);
  logger.info(`Identity: ${process.env.IDENTITY_SERVICE_URL}`);
  logger.info(`Post: ${process.env.POST_SERVICE_URL}`);
  logger.info(`Media: ${process.env.MEDIA_SERVICE_URL}`);
  logger.info(`Search: ${process.env.SEARCH_SERVICE_URL}`);
});
