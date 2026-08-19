"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.driversRouter = void 0;
const express_1 = require("express");
const in_memory_db_1 = require("../../db/in-memory.db");
const http_statuses_1 = require("../../core/types/http-statuses");
const error_utils_1 = require("../../core/utils/error.utils");
// Все маршруты, связанные с водителями, вынесены в отдельный роутер.
// В setup-app он подключается по базовому пути '/drivers'.
exports.driversRouter = (0, express_1.Router)({});
exports.driversRouter
    // Список всех video.
    .get('', (req, res) => {
    res.status(http_statuses_1.HttpStatus.Ok).send(in_memory_db_1.db.videos);
})
    // Video по id.
    .get('/:id', (req, res) => {
    const video = in_memory_db_1.db.videos.find((d) => d.id === +req.params.id);
    if (!video) {
        res
            .status(http_statuses_1.HttpStatus.NotFound)
            .send((0, error_utils_1.createErrorMessages)([{ field: 'id', message: 'Driver not found' }]));
        return;
    }
    res.status(http_statuses_1.HttpStatus.Ok).send(video);
})
    // Создание водителя: сначала валидируем тело, затем создаём.
    .post('', (req, res) => {
    const errors = validateDriverInputDto(req.body);
    if (errors.length > 0) {
        res.status(http_statuses_1.HttpStatus.BadRequest).send((0, error_utils_1.createErrorMessages)(errors));
        return;
    }
    const lastDriver = in_memory_db_1.db.drivers[in_memory_db_1.db.drivers.length - 1];
    const newDriver = {
        id: lastDriver ? lastDriver.id + 1 : 1,
        name: req.body.name,
        phoneNumber: req.body.phoneNumber,
        email: req.body.email,
        vehicleMake: req.body.vehicleMake,
        vehicleModel: req.body.vehicleModel,
        vehicleYear: req.body.vehicleYear,
        vehicleLicensePlate: req.body.vehicleLicensePlate,
        vehicleDescription: req.body.vehicleDescription,
        vehicleFeatures: req.body.vehicleFeatures,
        createdAt: new Date(),
    };
    in_memory_db_1.db.drivers.push(newDriver);
    res.status(http_statuses_1.HttpStatus.Created).send(newDriver);
})
    // Обновление водителя: проверяем, что он существует, затем валидируем тело.
    .put('/:id', (req, res) => {
    const index = in_memory_db_1.db.drivers.findIndex((d) => d.id === +req.params.id);
    if (index === -1) {
        res
            .status(http_statuses_1.HttpStatus.NotFound)
            .send((0, error_utils_1.createErrorMessages)([{ field: 'id', message: 'Driver not found' }]));
        return;
    }
    const errors = validateDriverInputDto(req.body);
    if (errors.length > 0) {
        res.status(http_statuses_1.HttpStatus.BadRequest).send((0, error_utils_1.createErrorMessages)(errors));
        return;
    }
    // Обновляем поля из тела запроса, сохраняя служебные id и createdAt.
    in_memory_db_1.db.drivers[index] = { ...in_memory_db_1.db.drivers[index], ...req.body };
    res.sendStatus(http_statuses_1.HttpStatus.NoContent);
})
    // Удаление водителя по id.
    .delete('/:id', (req, res) => {
    const index = in_memory_db_1.db.drivers.findIndex((d) => d.id === +req.params.id);
    if (index === -1) {
        res
            .status(http_statuses_1.HttpStatus.NotFound)
            .send((0, error_utils_1.createErrorMessages)([{ field: 'id', message: 'Driver not found' }]));
        return;
    }
    in_memory_db_1.db.drivers.splice(index, 1);
    res.sendStatus(http_statuses_1.HttpStatus.NoContent);
});
//# sourceMappingURL=videosRouter.js.map