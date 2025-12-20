
import type { Request, Response } from 'express'



export const userRegister = (req: Request, res: Response) => {
  const { username, name, email, password, address, } = req.body;

  //do next steps with these variables
  //Validate everything
  if (!username) throw Error("Username not found")
}
