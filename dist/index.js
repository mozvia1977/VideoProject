"use strict";
//import express from 'express';
//import { setupApp } from './setup-app';
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// создание приложения
//const app = express();
//setupApp(app);
//const PORT = process.env.PORT || 5001;
// ф-ия listen - запускает сервер и начинает прослушивать входящие запросы на указанном порту.
//app.listen(PORT, () => {
//console.log(`Example app listening on port ${PORT}`);
//});
//export default app*\
const express_1 = __importDefault(require("express"));
const setup_app_1 = require("./setup-app");
const app = (0, express_1.default)();
(0, setup_app_1.setupApp)(app);
const PORT = process.env.PORT || 5001;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Example app listening on port ${PORT}`);
    });
}
exports.default = app;
//# sourceMappingURL=index.js.map