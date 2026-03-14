"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateToken = generateToken;
const jsonwebtoken_1 = require("jsonwebtoken");
function generateToken(user) {
    const secretKey = process.env.SECRET_KEY;
    if (!secretKey) {
        throw new Error("SECRET_KEY no esta definido en la variables de entorno");
    }
    const jwtSecret = secretKey;
    const jwtOptions = {
        expiresIn: "1h",
    };
    const payload = {
        id_usuario: user.id_usuario,
        email: user.correo,
        role: user.id_rol,
    };
    try {
        return (0, jsonwebtoken_1.sign)(payload, jwtSecret, jwtOptions);
    }
    catch (error) {
        console.error("Error creando JWT:", error);
        throw new Error("Fallo al genera JWT.");
    }
}
