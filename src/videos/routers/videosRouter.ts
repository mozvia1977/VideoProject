import { Request, Response, Router } from 'express';
import { db } from '../../db/in-memory.db';
import { HttpStatus } from '../../core/types/http-statuses';
import { createErrorMessages } from '../../core/utils/error.utils';
import { Video } from '../types/video';
import { VideoCreateInput, VideoUpdateInput } from '../dto/video.input';
import { VideoListOutput } from '../dto/video.output';
import { validateVideoAttributes } from '../validation/video-attributes.validation';
import { mapToVideoOutput } from './mappers/map-video-to-output';
import { mapToVideoListOutput } from './mappers/map-list-videos-to-output';

// Все ответы этого роутера — в формате JSON:API (data / type / id / attributes).
export const videosRouter = Router({});

videosRouter
  // Список всех video: { meta, data: [...] }.
  .get('', (req: Request, res: Response<VideoListOutput>) => {
    res.status(HttpStatus.Ok).send(mapToVideoListOutput(db.videos));
  })

  // Одно видео по id: { data: { ... } }.
  .get('/:id', (req: Request<{ id: string }>, res: Response) => {
    const video = db.videos.find((d) => d.id === +req.params.id);

    if (!video) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([{ field: 'id', message: 'Video not found' }]),
        );
      return;
    }

    res.status(HttpStatus.Ok).send(mapToVideoOutput(video));
  })

  // Создание video: валидируем атрибуты, затем создаём.
  .post('', (req: Request<{}, {}, VideoCreateInput>, res: Response) => {
    const attributes = req.body.data.attributes;

    const errors = validateVideoAttributes(attributes);

    if (errors.length > 0) {
      res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
      return;
    }

    const lastVideo = db.videos[db.videos.length - 1];

    const newVideo: Video = {
      id: lastVideo ? lastVideo.id + 1 : 1,
      ...attributes,
      createdAt: new Date(),
    };

    db.videos.push(newVideo);
    res.status(HttpStatus.Created).send(mapToVideoOutput(newVideo));
  })

  // Обновление Video: проверяем существование, затем валидируем атрибуты.
  .put(
    '/:id',
    (req: Request<{ id: string }, {}, VideoUpdateInput>, res: Response) => {
      const index = db.videos.findIndex((d) => d.id === +req.params.id);

      if (index === -1) {
        res
          .status(HttpStatus.NotFound)
          .send(
            createErrorMessages([{ field: 'id', message: 'Video not found' }]),
          );
        return;
      }

      const attributes = req.body.data.attributes;

      const errors = validateVideoAttributes(attributes);

      if (errors.length > 0) {
        res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
        return;
      }

      // Обновляем поля из attributes, сохраняя служебные id и createdAt.
      db.videos[index] = { ...db.videos[index], ...attributes };

      res.sendStatus(HttpStatus.NoContent);
    },
  )

  // Удаление video по id.
  .delete('/:id', (req: Request<{ id: string }>, res: Response) => {
    const index = db.videos.findIndex((d) => d.id === +req.params.id);

    if (index === -1) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([{ field: 'id', message: 'Video not found' }]),
        );
      return;
    }

    db.videos.splice(index, 1);
    res.sendStatus(HttpStatus.NoContent);
  });