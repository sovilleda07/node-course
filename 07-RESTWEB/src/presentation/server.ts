import express, { Router } from 'express';
import type { Server as HttpServer } from 'node:http';
import path from 'path';

interface Options {
  port: number;
  routes: Router;
  public_path?: string;
}

export class Server {
  public readonly app = express();
  private serverListener: HttpServer | undefined;
  private readonly port: number;
  private readonly publicPath: string;
  private readonly routes: Router;

  constructor(options: Options) {
    const { port, routes, public_path = 'public' } = options;
    this.port = port;
    this.publicPath = public_path;
    this.routes = routes;
  }

  async start() {
    //* Middlewares: funciones que se ejecutan en todo momento que pase una ruta
    // Serealiza el body como json
    this.app.use(express.json()); // raw
    this.app.use(express.urlencoded({ extended: true })); // x-www-form-urlencoded

    //* Public Folder
    // Public folder
    this.app.use(express.static(this.publicPath));

    //* Routes
    this.app.use(this.routes);

    //*SPA
    this.app.get('/*filepath', (req, res) => {
      const indexPath = path.join(
        __dirname + `../../../${this.publicPath}/index.html`,
      );
      res.sendFile(indexPath);
      return;
    });

    this.serverListener = this.app.listen(this.port, () => {
      console.log(`Server running on PORT ${this.port}`);
    });
  }
  public close(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.serverListener) {
        resolve();
        return;
      }

      this.serverListener.close((error) => {
        this.serverListener = undefined;

        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
  }
}
