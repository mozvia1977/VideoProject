import { Video } from '../../types/video';
import { VideoListOutput } from '../../dto/video.output';
import { mapVideoToResource } from './map-video-to-output';

// Ответ со списком водителей (JSON:API list). Каждый элемент маппится тем же
// mapDriverToResource, что и одиночный ресурс — без дублирования логики.
export const mapToVideoListOutput = (videos: Video[]): VideoListOutput => {
  return {
    meta: {},
    data: videos.map(mapVideoToResource),
  };
};