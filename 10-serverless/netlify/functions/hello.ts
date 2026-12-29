import type { Config, Context } from '@netlify/functions';

export default async (req: Request, context: Context) => {
  console.log('Hola Mundo desde los logs');

  return new Response(JSON.stringify({ message: 'Hola mundo' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const config: Config = {
  path: '/hello',
};
