"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateVideoAttributes = void 0;
const video_1 = require("../types/video");
//базовая проверка е-мэйл адресов
//const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Строка считается некорректной, если это не строка или её длина (после trim)
// выходит за границы [min, max]. Вынесено отдельно, чтобы не дублировать проверку.
const isInvalidString = (value, min, max) => typeof value !== 'string' ||
    value.trim().length < min ||
    value.trim().length > max;
// Ручная валидация атрибутов видео (data.attributes из JSON:API-запроса).
// Возвращает список ошибок; пустой список означает, что данные корректны.
const validateVideoAttributes = (data) => {
    const errors = [];
    if (isInvalidString(data.title, 0, 40)) {
        errors.push({ field: 'title', message: 'Invalid title' });
    }
    if (isInvalidString(data.author, 0, 20)) {
        errors.push({ field: 'author', message: 'Invalid author' });
    }
    if (isInvalidString(data.minAgeRestriction, 1, 18)) {
        errors.push({ field: 'minAgeRestriction', message: 'Invalid minAgeRestriction' });
    }
    if (!Array.isArray(data.availableResolutions)) {
        errors.push({
            field: 'availableResolutions',
            message: 'availableResolutions must be an array',
        });
    }
    else {
        const availableResolutions = Object.values(video_1.Resolutions);
        const hasInvalidResolutions = data.availableResolutions.some((Resolutions) => !availableResolutions.includes(Resolutions));
        if (hasInvalidResolutions) {
            errors.push({
                field: 'vehicleFeatures',
                message: 'Invalid vehicleFeatures',
            });
        }
    }
    return errors;
};
exports.validateVideoAttributes = validateVideoAttributes;
//# sourceMappingURL=video-attributes.validation.js.map