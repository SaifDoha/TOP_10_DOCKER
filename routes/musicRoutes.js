const express = require("express");

function creerMusicRoutes(controller) {
  const router = express.Router();
  router.get("/apple", controller.getAppleAlbums.bind(controller));
  router.get("/audius", controller.getAudiusAlbums.bind(controller));
  router.get("/static", controller.getStaticAlbums.bind(controller));

  return router;
}

module.exports = creerMusicRoutes;
