"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapToVideoOutput = exports.mapVideoToResource = void 0;
const resource_type_1 = require("../../../core/types/resource-type");
// Превращает водителя из БД в JSON:API-ресурс: числовой id -> строку,
// поля переносим в attributes. Используется и для одного водителя, и для списка.
/*export const mapVideoToResource = (
  video: Video,
): JsonApiResource<ResourceType.Videos, Resolutions> => {
  return {
    type: ResourceType.Videos,
    id: video.id.toString(),
    attributes: {
      title: video.title,
      author: video.author,
      canBeDownloaded: video.canBeDownloaded,
      minAgeRestriction: video.minAgeRestriction,
      createdAt: video.createdAt,
      publicationDate: video.publicationDate,
      availableResolutions: video.availableResolutions,
      
    },
  };
};*/
const mapVideoToResource = (video) => {
    return {
        type: resource_type_1.ResourceType.Videos,
        id: video.id.toString(),
        attributes: {
            title: video.title,
            author: video.author, // <div> Исправили athor -> author
            canBeDownloaded: video.canBeDownloaded,
            minAgeRestriction: video.minAgeRestriction,
            createdAt: video.createdAt,
            publicationDate: video.publicationDate,
            availableResolutions: video.availableResolutions,
        },
    };
};
exports.mapVideoToResource = mapVideoToResource;
// Ответ с одним video (JSON:API single resource).
const mapToVideoOutput = (video) => {
    return { data: (0, exports.mapVideoToResource)(video) };
};
exports.mapToVideoOutput = mapToVideoOutput;
//# sourceMappingURL=map-video-to-output.js.map