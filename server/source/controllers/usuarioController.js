"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.usuarioController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const custom_error_1 = require("../errors/custom.error");
const client_1 = require("@prisma/client");
const passport_1 = __importDefault(require("passport"));
const authUtils_1 = require("../config/authUtils");
class usuarioController {
    prisma = new client_1.PrismaClient();
    // Listado de usuarios
    getUsuarios = async (request, response, next) => {
        try {
            const listado = await this.prisma.usuario.findMany({});
            response.json(listado);
        }
        catch (error) {
            next(error);
        }
    };
    register = async (req, res, next) => {
        try {
            const { nombre, correo, contrasena, role } = req.body;
            const salt = await bcryptjs_1.default.genSalt(10);
            const hash = await bcryptjs_1.default.hash(contrasena, salt);
            const user = await this.prisma.usuario.create({
                data: {
                    nombre,
                    correo,
                    contrasena: hash,
                    id_rol: client_1.Role[role],
                },
            });
            res.status(201).json({
                success: true,
                message: "Usuario creado",
                data: user,
            });
        }
        catch (error) {
            next(error);
        }
    };
    login = async (req, res, next) => {
        passport_1.default.authenticate("local", { session: false }, async (err, user, info) => {
            if (err)
                return next(err);
            if (!user) {
                return res
                    .status(401)
                    .json({ success: false, message: info.message });
            }
            try {
                // Actualizar último inicio de sesión
                await this.prisma.usuario.update({
                    where: {
                        id_usuario: user.id_usuario, // usa el id del usuario autenticado
                    },
                    data: {
                        ultimo_inicio_sesion: new Date(),
                    },
                });
                // ingresar inicio de sesion en login logs
                let datetime = new Date();
                await this.prisma.login_logs.create({
                    data: {
                        id_usuario: user.id_usuario,
                        fecha_login: datetime,
                    },
                });
                // Generar token
                const token = (0, authUtils_1.generateToken)(user);
                return res.json({
                    success: true,
                    message: "Inicio de sesión exitoso",
                    token,
                });
            }
            catch (updateError) {
                return next(updateError);
            }
        })(req, res, next);
    };
    userAuth = (req, res, next) => {
        try {
            const usuario = req.user;
            res.json(usuario);
        }
        catch (error) {
            next(error);
        }
    };
    // Listado de Técnicos
    getByUser = async (request, response, next) => {
        try {
            const listado = await this.prisma.usuario.findMany({
                where: {
                    id_rol: "TECNICO", //Filtra solo los técnicos
                },
                orderBy: {
                    id_usuario: "asc",
                },
            });
            response.json(listado);
        }
        catch (error) {
            next(error);
        }
    };
    //Obtener por Id
    getById = async (request, response, next) => {
        try {
            let idUsuario = parseInt(request.params.id);
            if (isNaN(idUsuario)) {
                next(custom_error_1.AppError.badRequest("El ID no es válido"));
            }
            const objUsuario = await this.prisma.usuario.findFirst({
                where: { id_usuario: idUsuario },
            });
            if (objUsuario) {
                response.status(200).json(objUsuario);
            }
            else {
                next(custom_error_1.AppError.notFound("No existe el Uusario"));
            }
        }
        catch (error) {
            next(error);
        }
    };
    //Crear
    create = async (request, response, next) => {
        try {
            const body = request.body;
            const hashedPassword = await bcryptjs_1.default.hash(body.contrasena, 10); // 10 = salt rounds
            const newTecnico = await this.prisma.usuario.create({
                data: {
                    nombre: body.nombre,
                    correo: body.correo,
                    contrasena: hashedPassword,
                    activo: body.activo === 1,
                    id_rol: client_1.Role.TECNICO,
                },
            });
            response.status(201).json(newTecnico);
        }
        catch (error) {
            console.error("Error creando Tecnico:", error);
            next(error);
        }
    };
    createUsuario = async (request, response, next) => {
        try {
            const body = request.body;
            const hashedPassword = await bcryptjs_1.default.hash(body.contrasena, 10); // 10 = salt rounds
            const newTecnico = await this.prisma.usuario.create({
                data: {
                    nombre: body.nombre,
                    correo: body.correo,
                    contrasena: hashedPassword,
                    activo: body.activo === 1,
                    id_rol: body.id_rol,
                },
            });
            response.status(201).json(newTecnico);
        }
        catch (error) {
            console.error("Error creando Usuario:", error);
            next(error);
        }
    };
    //Actualizar una categoria
    update = async (request, response, next) => {
        try {
            const body = request.body;
            const idTecnico = parseInt(request.params.id);
            //Obtener categoria anterior
            const TecnicoExistente = await this.prisma.usuario.findUnique({
                where: { id_usuario: idTecnico },
            });
            if (!TecnicoExistente) {
                response.status(404).json({ message: "El tecnico no existe" });
                return;
            }
            //Actualizar
            const updateTecnico = await this.prisma.usuario.update({
                where: {
                    id_usuario: idTecnico,
                },
                data: {
                    nombre: body.nombre,
                    correo: body.correo,
                    activo: body.activo === 1 ? true : false,
                },
            });
            response.json(updateTecnico);
        }
        catch (error) {
            next(error);
        }
    };
}
exports.usuarioController = usuarioController;
