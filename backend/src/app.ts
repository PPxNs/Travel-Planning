import express from 'express';

//import : login
import { loginRouter } from './modules/login/login.routes.js';
import { registerRouter } from './modules/login/register.routes.js';
//import : 

//import : community
import { likesRouter } from './modules/community/likes/likes.routes.js';
import { repostsRouter } from './modules/community/reposts/reposts.routes.js';
import { commentsRouter } from './modules/community/comments/comments.routes.js';
import { sharesRouter } from './modules/community/shares/shares.routes.js';
import { bookmarksRouter } from './modules/community/bookmarks/bookmarks.routes.js';

export function createApp() {
  const app = express();
  app.use(express.json());

  //function : login
  app.use('/api/login', loginRouter);
  app.use('/api/login', registerRouter);

  //function : community
  app.use('/api/community', likesRouter);
  app.use('/api/community', repostsRouter);
  app.use('/api/community', commentsRouter);
  app.use('/api/community', sharesRouter);
  app.use('/api/community', bookmarksRouter);

  return app;
}