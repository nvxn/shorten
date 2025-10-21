import express, { Application } from "express";
import { UrlRouter } from "./routes/url.routes";
import { connectDB, disconnectDB } from "./database/mongo";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { notFound } from "./middlewares/notFound.middleware";
import { rateLimiterMiddleware } from "./middlewares/rateLimiter.middleware";
import cors from "cors";

export class App {
  private app: Application;

  constructor() {
    this.app = express();
    this.setMiddlewares();
    this.setRoutes();
  }

  private setMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));
    this.app.use(cors());
    this.app.use(rateLimiterMiddleware);
  }

  private setRoutes(): void {
    const urlRouter = new UrlRouter();
    this.app.use("/", urlRouter.router);

    this.app.use(notFound);
    this.app.use(errorHandler);
  }

  public async start(): Promise<void> {
    await connectDB();
  }

  public async stop(): Promise<void> {
    await disconnectDB();
  }

  public getApp(): Application {
    return this.app;
  }
}
