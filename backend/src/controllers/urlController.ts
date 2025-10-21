import { Request, Response, NextFunction } from "express";
import Shorten from "../database/shorten.model";
import { generateKey } from "../utils/key";
import validator from "validator";
import { config } from "../config/config";

export class UrlController {
  public healthCheck(req: Request, res: Response): void {
    res.status(200).json({ message: "Ok" });
  }

  public async receiveUrl(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { url } = req.body;

      if (!url || typeof url !== "string" || !validator.isURL(url, { require_protocol: true })) {
        res.status(400).json({ error: "URL inválida. Asegurate de incluir protocolo (https:// o http://)" });
        return;
      }

      const existing = await Shorten.findOne({ url }).exec();
      if (existing) {
        res.status(200).json({ shortUrl: `${config.webUrl}/${existing.key}` });
        return;
      }

      let key = generateKey();
      let collision = await Shorten.findOne({ key }).exec();
      const maxAttempts = 5;
      let attempts = 0;
      while (collision && attempts < maxAttempts) {
        key = generateKey();
        collision = await Shorten.findOne({ key }).exec();
        attempts += 1;
      }
      if (collision) {
        res.status(500).json({ error: "No se pudo generar clave única, intentá de nuevo" });
        return;
      }

      const newEntry = new Shorten({ key, url });
      await newEntry.save();

      res.status(201).json({ shortUrl: `${config.webUrl}/${key}` });
    } catch (error) {
      next(error);
    }
  }

  public async redirectToOriginal(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { key } = req.params;

      if (!key) {
        res.status(400).json({ error: "Key es requerida" });
        return;
      }

      const entry = await Shorten.findOne({ key }).exec();

      if (!entry) {
        res.status(404).json({ error: "URL no encontrada" });
        return;
      }

      res.redirect(302, entry.url);
    } catch (error) {
      next(error);
    }
  }
}
