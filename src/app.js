import express from "express";
import morgan from "morgan";
import userRoutes from "./src/routes/userRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import logger from "./src/middleware/logger.js";
import notFound from "./src/middleware/404handler.js";
import errorHandler from "./src/middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(logger);

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
