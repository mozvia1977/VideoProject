"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createErrorMessages = void 0;
// Оборачивает список ошибок в единый формат ответа: { errorMessages: [...] }.
const createErrorMessages = (errors) => {
    return { errorsMessages: errors };
};
exports.createErrorMessages = createErrorMessages;
//# sourceMappingURL=error.utils.js.map