import { Request, Response, Router } from 'express';
import { db } from '../../db/in-memory.db';
import { HttpStatus } from '../../core/types/http-statuses';
import { createErrorMessages } from '../../core/utils/error.utils';
import { Video } from '../types/video';
import {
  validateCreateVideoDto,
  validateUpdateVideoDto,
} from '../validation/video-input-dto.validation';

export const videosRouter = Router({});

videosRouter
  .get('', (req: Request, res: Response) => {
    res.status(HttpStatus.Ok).send(db.videos);
  })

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

    res.status(HttpStatus.Ok).send(video);
  })

  .post('', (req: Request, res: Response) => {
    const errors = validateCreateVideoDto(req.body);

    if (errors.length > 0) {
      res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
      return;
    }

    const lastVideo = db.videos[db.videos.length - 1];

    const createdAt = new Date();
    const publicationDate = new Date(
      createdAt.getTime() + 24 * 60 * 60 * 1000,
    );

    const newVideo: Video = {
      id: lastVideo ? lastVideo.id + 1 : 1,
      title: req.body.title,
      author: req.body.author,
      canBeDownloaded: false,
      minAgeRestriction: null,
      publicationDate: publicationDate.toISOString(),
      availableResolutions: req.body.availableResolutions,
      createdAt: createdAt.toISOString(),
    };

    db.videos.push(newVideo);
    res.status(HttpStatus.Created).send(newVideo);
  })

  .put('/:id', (req: Request<{ id: string }>, res: Response) => {
    const errors = validateUpdateVideoDto(req.body);

    if (errors.length > 0) {
      res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
      return;
    }

    const video = db.videos.find((d) => d.id === +req.params.id);

    if (!video) {
      res
        .status(HttpStatus.NotFound)
        .send(
          createErrorMessages([{ field: 'id', message: 'Video not found' }]),
        );
      return;
    }

    video.title = req.body.title;
    video.author = req.body.author;
    video.availableResolutions = req.body.availableResolutions;
    video.canBeDownloaded = req.body.canBeDownloaded;
    video.minAgeRestriction = req.body.minAgeRestriction;
    video.publicationDate = req.body.publicationDate;

    res.sendStatus(HttpStatus.NoContent);
  })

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