//Building a wallet recharge sytem

import './bootstrap.ts'
import { app } from './app.ts'

//Let the server listen
async function listen(): Promise<void> { //Create a logger utility which will log every error message
  try {
    const port = process.env.PORT
    if (!port) throw new Error("Port not loaded from env")
    app.listen(port, (): void => {
      console.log("App running on port: ", port);
    })
  } catch (e) {
    console.log(e);
  }
}

async function main(): Promise<void> {
  listen();
}

main()

