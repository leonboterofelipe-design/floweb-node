import { TemplateService } from "../services/TemplateService.js";

export class HomeController {
  static getHomePage(req, res) {
    try {
      const htmlContent = TemplateService.renderFullPage();
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
      return res.status(200).send(htmlContent);
    } catch (error) {
      console.error("Error al renderizar página de inicio:", error);
      return res.status(500).send("Error interno del servidor.");
    }
  }
}