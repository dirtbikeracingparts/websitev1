"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppRoutes = void 0;
const express_1 = require("express");
const usuario_routes_1 = require("./usuario.routes");
class AppRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        // ----Agregar las rutas----
        router.use("/usuarios", usuario_routes_1.UsuarioRoutes.routes);
        return router;
    }
}
exports.AppRoutes = AppRoutes;
