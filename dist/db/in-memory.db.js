"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const video_1 = require("../videos/types/video");
exports.db = {
    videos: [
        {
            id: 1,
            title: 'The running man',
            author: 'Vasya',
            canBeDownloaded: true,
            minAgeRestriction: 12,
            createdAt: '2026-07-14T12:22:29.402Z',
            publicationDate: '2026-07-14T12:22:29.402Z',
            availableResolutions: [video_1.Resolutions.P144],
        },
        {
            id: 2,
            title: 'Run',
            author: 'Kurosava',
            canBeDownloaded: true,
            minAgeRestriction: 12,
            createdAt: '2026-07-14T12:22:29.402Z',
            publicationDate: '2026-07-14T12:22:29.402Z',
            availableResolutions: [video_1.Resolutions.P144],
        },
        {
            id: 3,
            title: 'Titanic',
            author: 'Petya',
            canBeDownloaded: false,
            minAgeRestriction: 16,
            createdAt: '2026-07-14T12:22:29.402Z',
            publicationDate: '2026-07-14T12:22:29.402Z',
            availableResolutions: [video_1.Resolutions.P144],
        },
    ],
};
//# sourceMappingURL=in-memory.db.js.map