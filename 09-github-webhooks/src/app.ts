import express, { Request } from 'express';
import { envs } from './config';
import { GithubController } from './presentation/github/controller';
import { GithubSha256Middleware } from './presentation/services/middlewares/github-sha256.middleware';

(() => {
  main();
})();

function main() {
  const app = express();

  const controller = new GithubController();

  app.post(
    '/api/github',
    express.json({
      verify: (req, _res, body) => {
        (req as Request).rawBody = body;
      },
    }),
    GithubSha256Middleware.verify,
    controller.webhookHandler,
  );

  app.listen(envs.PORT, () => {
    console.log(`App running on port ${envs.PORT}`);
  });
}
