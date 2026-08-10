// 1. Перечисление для доступных разрешений видео
export enum Resolutions {
  P144 = 'P144',
  P240 = 'P240',
  P360 = 'P360',
  P480 = 'P480',
  P720 = 'P720',
  P1080 = 'P1080',
  P1440 = 'P1440',
  P2160 = 'P2160',
}

// 2. Описание типа Video на основе спецификации API
export type Video = {
  id: number; // integer($int32)
  title: string;
  author: string;
  canBeDownloaded: boolean; // By default - false
  minAgeRestriction: number | null; // integer($int32), min: 1, max: 18, default: null
  createdAt: string; // string($date-time)
  publicationDate: string; // string($date-time), By default - +1 day from CreatedAt
  availableResolutions: Resolutions[]; // Массив разрешений из Enum
};