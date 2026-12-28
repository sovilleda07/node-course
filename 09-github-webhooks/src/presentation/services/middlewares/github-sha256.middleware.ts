import { Webhooks } from '@octokit/webhooks';
import { NextFunction, Request, Response } from 'express';
import type { Buffer } from 'node:buffer';
import { envs } from '../../../config';

declare global {
  namespace Express {
    interface Request {
      rawBody?: Buffer;
    }
  }
}

const webhooks = new Webhooks({ secret: envs.SECRET_TOKEN });

export class GithubSha256Middleware {
  static verify = async (req: Request, res: Response, next: NextFunction) => {
    const signature = req.header('x-hub-signature-256');

    if (!signature) {
      res.status(401).send('Unauthorized');
      return;
    }

    if (!req.rawBody?.length) {
      res.status(400).send('Missing request body');
      return;
    }

    if (!(await webhooks.verify(req.rawBody.toString('utf8'), signature))) {
      res.status(401).send('Unauthorized');
      return;
    }

    next();
  };
}
