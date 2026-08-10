import { Video, Resolutions } from '../types/video';

// Атрибуты video в терминах JSON:API (поля data.attributes).
// Одни и те же поля используются и во входных запросах, и в ответах.
export type VideoAttributes = {
  
  id: number; // integer($int32)
    title: string;
    author: string;
    canBeDownloaded: boolean; // By default - false
    minAgeRestriction: number | null; // integer($int32), min: 1, max: 18, default: null
    createdAt: string; // string($date-time)
    publicationDate: string; // string($date-time), By default - +1 day from CreatedAt
    availableResolutions: Resolutions[]; // Массив разрешений из Enum
};