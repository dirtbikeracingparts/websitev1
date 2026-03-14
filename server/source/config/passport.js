"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const passport_1 = __importDefault(require("passport"));
const passport_local_1 = require("passport-local");
const passport_jwt_1 = require("passport-jwt");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const jwtOptions = {
    jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.SECRET_KEY,
};
// LocalStrategy: para login con usuario y contraseña
passport_1.default.use(new passport_local_1.Strategy({
    usernameField: "correo",
    passwordField: "contrasena",
}, async (correo, contrasena, done) => {
    try {
        const user = await prisma.usuario.findUnique({ where: { correo } });
        if (!user)
            return done(null, false, { message: "Usuario no registrado" });
        const isMatch = await bcryptjs_1.default.compare(contrasena, user.contrasena);
        if (!isMatch)
            return done(null, false, { message: "Contraseña incorrecta" });
        return done(null, user);
    }
    catch (error) {
        return done(error);
    }
}));
// JwtStrategy: para proteger rutas con token JWT
passport_1.default.use(new passport_jwt_1.Strategy(jwtOptions, async (payload, done) => {
    try {
        const user = await prisma.usuario.findUnique({
            where: { id_usuario: payload.id_usuario },
        });
        if (user)
            return done(null, user);
        else
            return done(null, false);
    }
    catch (error) {
        return done(error, false);
    }
}));
exports.default = passport_1.default;
