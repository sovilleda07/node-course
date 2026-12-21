import { Request, Response } from 'express';

export class AuthController {
  // DI
  constructor() {}
  registerUser = (req: Request, res: Response) => {
    res.json('registerUser');
  };
  LoginUser = (req: Request, res: Response) => {
    res.json('LoginUser');
  };
  ValidateEmail = (req: Request, res: Response) => {
    res.json('ValidateEmail');
  };
}
