"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupApp = void 0;
const express_1 = __importDefault(require("express"));
const videosRouter_1 = require("./videos/routers/videosRouter");
const testing_router_1 = require("./testing/routers/testing.router");
//import { setupSwagger } from './core/swagger/setup-swagger';
const http_statuses_1 = require("./core/types/http-statuses");
const setupApp = (app) => {
    // express.json() парсит JSON из тела запроса и кладёт его в req.body.
    app.use(express_1.default.json());
    // Health-check: простой ответ, что сервер жив.
    app.get('/', (req, res) => {
        res.status(http_statuses_1.HttpStatus.Ok).send('Hello world!');
    });
    // Каждый модуль подключается по своему базовому пути (все ресурсы — под /api).
    app.use('/api/videos', videosRouter_1.videosRouter);
    app.use('/api/testing', testing_router_1.testingRouter);
    // Swagger UI с документацией API (доступно по /api).
    //setupSwagger(app);
    return app;
};
exports.setupApp = setupApp;
//# sourceMappingURL=setup-app.js.map