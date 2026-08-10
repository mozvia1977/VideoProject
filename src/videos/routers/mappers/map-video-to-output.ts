import { Resolutions, Video } from '../../types/video';
import { VideoAttributes } from '../../dto/video-attributes';
import { VideoOutput } from '../../dto/video.output';
import { JsonApiResource } from '../../../core/types/json-api';
import { ResourceType } from '../../../core/types/resource-type';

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

export const mapVideoToResource = (
  video: Video,
): JsonApiResource<ResourceType.Videos, VideoAttributes> => { // <div> Изменили Resolutions на VideoAttributes
  return {
    type: ResourceType.Videos,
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

// Ответ с одним video (JSON:API single resource).
export const mapToVideoOutput = (video: Video): VideoOutput => {
  return { data: mapVideoToResource(video) };
};