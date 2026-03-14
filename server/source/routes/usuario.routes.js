"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioRoutes = void 0;
const express_1 = require("express");
const usuarioController_1 = require("../controllers/usuarioController");
class UsuarioRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        const controller = new usuarioController_1.usuarioController();
        router.get("/", controller.getUsuarios);
        return router;
    }
}
exports.UsuarioRoutes = UsuarioRoutes;
