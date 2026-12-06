"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.videosRouter = void 0;
const express_1 = require("express");
const in_memory_db_1 = require("../../db/in-memory.db");
const http_statuses_1 = require("../../core/types/http-statuses");
const error_utils_1 = require("../../core/utils/error.utils");
const video_input_dto_validation_1 = require("../validation/video-input-dto.validation");
// Все маршруты, связанные с водителями, вынесены в отдельный роутер.
// В setup-app он подключается по базовому пути '/drivers'.
exports.videosRouter = (0, express_1.Router)({});
exports.videosRouter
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
            .send((0, error_utils_1.createErrorMessages)([{ field: req.params.id, message: 'Video not found' }]));
        return;
    }
    res.status(http_statuses_1.HttpStatus.Ok).send(video);
})
    // Создание Video: сначала валидируем тело, затем создаём.
    .post('', (req, res) => {
    const errors = (0, video_input_dto_validation_1.validateVideoInputDto)(req.body);
    if (errors.length > 0) {
        res.status(http_statuses_1.HttpStatus.BadRequest).send((0, error_utils_1.createErrorMessages)(errors));
        return;
    }
    const lastVideo = in_memory_db_1.db.videos[in_memory_db_1.db.videos.length - 1];
    const today = new Date();
    const pubDate = today.setDate(today.getDate() + 1);
    const newVideo = {
        id: lastVideo ? lastVideo.id + 1 : 1,
        title: req.body.title,
        author: req.body.author,
        canBeDownloaded: false,
        minAgeRestriction: req.body.minAgeRestriction || null,
        publicationDate: String(pubDate), //надо прибавить один день,
        availableResolutions: req.body.availableResolutions,
        createdAt: today.toISOString(),
    };
    in_memory_db_1.db.videos.push(newVideo);
    res.status(http_statuses_1.HttpStatus.Created).send(newVideo);
})
    // Обновление Video: проверяем, что он существует, затем валидируем тело.
    .put('/:id', (req, res) => {
    const index = in_memory_db_1.db.videos.findIndex((d) => d.id === +req.params.id);
    if (index === -1) {
        res
            .status(http_statuses_1.HttpStatus.NotFound)
            .send((0, error_utils_1.createErrorMessages)([{ field: 'id', message: 'Video not found' }]));
        return;
    }
    const errors = (0, video_input_dto_validation_1.validateVideoInputDto)(req.body);
    if (errors.length > 0) {
        res.status(http_statuses_1.HttpStatus.BadRequest).send((0, error_utils_1.createErrorMessages)(errors));
        return;
    }
    // Обновляем поля из тела запроса, сохраняя служебные id и createdAt.
    in_memory_db_1.db.videos[index] = { ...in_memory_db_1.db.videos[index], ...req.body };
    res.sendStatus(http_statuses_1.HttpStatus.NoContent);
})
    // Удаление Video по id.
    .delete('/:id', (req, res) => {
    const index = in_memory_db_1.db.videos.findIndex((d) => d.id === +req.params.id);
    if (index === -1) {
        res
            .status(http_statuses_1.HttpStatus.NotFound)
            .send((0, error_utils_1.createErrorMessages)([{ field: req.params.id, message: 'Video not found' }]));
        return;
    }
    in_memory_db_1.db.videos.splice(index, 1);
    res.sendStatus(http_statuses_1.HttpStatus.NoContent);
});
//# sourceMappingURL=videosRouter.js.map