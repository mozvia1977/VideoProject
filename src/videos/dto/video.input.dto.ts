import { Resolutions } from '../types/video';

// Данные, которые клиент присылает при создании video
// (без служебных id и createdAt — их проставляет сервер).
export type VideoInputDto = {
  title: string;
  author: string;
  canBeDownloaded: boolean;
  minAgeRestriction: number|null;
  publicationDate: string;
    availableResolutions: Resolutions[];
};