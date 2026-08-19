"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapToVideoListOutput = void 0;
const map_video_to_output_1 = require("./map-video-to-output");
// Ответ со списком водителей (JSON:API list). Каждый элемент маппится тем же
// mapDriverToResource, что и одиночный ресурс — без дублирования логики.
const mapToVideoListOutput = (videos) => {
    return {
        meta: {},
        data: videos.map(map_video_to_output_1.mapVideoToResource),
    };
};
exports.mapToVideoListOutput = mapToVideoListOutput;
//# sourceMappingURL=map-list-videos-to-output.js.map