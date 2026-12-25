// Humanoide – Medien · Vorlage: _gemeinsam/medienseite.js · Inhalte: medien-daten.js (scripts/spezies/medienseite-einbauen.mjs)
import "/Aporia/inhalte/spezies/_gemeinsam/medien-player.js";
import { applyAporiaRoutes } from "/Aporia/Men%C3%BCs/adapter/aporia-routes.js";
import { medienseiteZeigen } from "/Aporia/inhalte/spezies/_gemeinsam/medienseite.js";
import daten from "./medien-daten.js";

applyAporiaRoutes(document);
medienseiteZeigen(daten);
