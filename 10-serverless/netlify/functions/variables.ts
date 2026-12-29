import type { Config, Context } from '@netlify/functions';

export default async (req: Request, context: Context) => {
  const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;

  if (!myImportantVariable) {
    return new Response(
      JSON.stringify({ error: 'Missing MY_IMPORTANT_VARIABLE' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }

  console.log('Hola Mundo desde los logs');

  return new Response(JSON.stringify({ myImportantVariable }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const config: Config = {
  path: '/variables',
};
