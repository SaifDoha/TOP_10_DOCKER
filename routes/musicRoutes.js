const express = require("express");

//Get the controller as a parameter to create routes
function creerMusicRoutes(controller) {
  const router = express.Router(); // Crée un routeur Express

   router.get("/apple", (req, res) => {
        return controller.getAppleAlbums(req, res);
    });

    router.get("/audius", (req, res) => {
        return controller.getAudiusAlbums(req, res);
    });

    router.get("/static", (req, res) => {
        return controller.getStaticAlbums(req, res);
    });

  return router;
}

module.exports = creerMusicRoutes;
//
