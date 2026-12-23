const express = require("express");

//Get the controller as a parameter to create routes
function creerMusicRoutes(controller) {
  const router = express.Router(); // Crée un routeur Express
  router.get("/apple", controller.getAppleAlbums.bind(controller));
  router.get("/audius", controller.getAudiusAlbums.bind(controller));
  router.get("/static", controller.getStaticAlbums.bind(controller));

  return router;
}

module.exports = creerMusicRoutes;
