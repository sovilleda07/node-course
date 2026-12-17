import express from 'express';
import { envs } from '../src/config/envs';
import { Server } from '../src/presentation/server';
import { AppRoutes } from '../src/presentation/routes';

const routes = AppRoutes.routes;

export const testServer = new Server({
  port: envs.PORT,
  routes,
});

testServer.app.use(express.json());
testServer.app.use(express.urlencoded({ extended: true }));
testServer.app.use(routes);
