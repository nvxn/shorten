import { Router } from "express";
import { UrlController } from "../controllers/urlController";

export class UrlRouter {
  public router: Router;
  private controller: UrlController;

  constructor() {
    this.router = Router();
    this.controller = new UrlController();
    this.initRoutes();
  }

  private initRoutes(): void {
    this.router.get("/health-check", this.controller.healthCheck.bind(this.controller));
    this.router.post("/", this.controller.receiveUrl.bind(this.controller));
    this.router.get("/:key", this.controller.redirectToOriginal.bind(this.controller));
  }
}
