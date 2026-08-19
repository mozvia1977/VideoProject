"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateVideoInputDto = void 0;
const video_1 = require("../types/video");
//const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Строка считается некорректной, если это не строка или её длина (после trim)
// выходит за границы [min, max]. Вынесено отдельно, чтобы не дублировать проверку.
const isInvalidString = (value, min, max) => typeof value !== 'string' ||
    value.trim().length < min ||
    value.trim().length > max;
// Ручная валидация тела запроса (на этом этапе — без сторонних библиотек).
// Возвращает список ошибок; пустой список означает, что данные корректны.
const validateVideoInputDto = (data) => {
    const errors = [];
    if (isInvalidString(data.title, 1, 40)) {
        errors.push({ field: 'title', message: 'Invalid title' });
    }
    if (isInvalidString(data.author, 1, 20)) {
        errors.push({ field: 'author', message: 'Invalid author' });
    }
    if (!Array.isArray(data.availableResolutions)) {
        errors.push({
            field: 'Resolutions',
            message: 'Resolutions must be an array',
        });
    }
    else {
        const validFeatures = Object.values(video_1.Resolutions);
        const hasInvalidFeature = data.availableResolutions.some((feature) => !validFeatures.includes(feature));
        if (hasInvalidFeature) {
            errors.push({
                field: 'Resolutions',
                message: 'Invalid resolutions',
            });
        }
    }
    return errors;
};
exports.validateVideoInputDto = validateVideoInputDto;
//# sourceMappingURL=video-input-dto.validation.js.map