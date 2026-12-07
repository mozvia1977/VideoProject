import express, { Express, Request, Response } from 'express';
import { videosRouter } from './videos/routers/videosRouter';
import { testingRouter } from './testing/routers/testing.router';
//import { setupSwagger } from './core/swagger/setup-swagger';
import { HttpStatus } from './core/types/http-statuses';


export const setupApp = (app: Express) => {
  // express.json() парсит JSON из тела запроса и кладёт его в req.body.
  app.use(express.json());

  // Health-check: простой ответ, что сервер жив.
  app.get('/', (req: Request, res: Response) => {
    res.status(HttpStatus.Ok).send('Hello world!');
  });

  // Каждый модуль подключается по своему базовому пути (все ресурсы — под /api).
  app.use('/api/videos', videosRouter);
  app.use('/api/testing/all-data', testingRouter);

  // Swagger UI с документацией API (доступно по /api).
  //setupSwagger(app);

  return app;
};