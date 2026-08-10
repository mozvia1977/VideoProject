import { Video, Resolutions } from '../videos/types/video';

// Создаем тип для самой базы данных
type DatabaseType = {
  videos: Video[];
};

export const db: DatabaseType = {
  videos: [
    {
      id: 1,
      title: 'The running man',
      author: 'Vasya',
      canBeDownloaded: true,
      minAgeRestriction: 12,
      createdAt: '2026-07-14T12:22:29.402Z',
      publicationDate: '2026-07-14T12:22:29.402Z',
      availableResolutions: [Resolutions.P144],
    },
    {
      id: 2,
      title: 'Run',
      author: 'Kurosava',
      canBeDownloaded: true,
      minAgeRestriction: 12,
      createdAt: '2026-07-14T12:22:29.402Z',
      publicationDate: '2026-07-14T12:22:29.402Z',
      availableResolutions: [Resolutions.P144],
    },
    {
      id: 3,
      title: 'Titanic',
      author: 'Petya',
      canBeDownloaded: false,
      minAgeRestriction: 16,
      createdAt: '2026-07-14T12:22:29.402Z',
      publicationDate: '2026-07-14T12:22:29.402Z',
      availableResolutions: [Resolutions.P144],
    },
  ],
};