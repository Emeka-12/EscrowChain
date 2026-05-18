declare module "express" {
  export type Request = any;
  export type Response = any;

  type Handler = (req: Request, res: Response) => void;

  interface App {
    use: (...args: any[]) => void;
    get: (path: string, handler: Handler) => void;
    listen: (port: number, callback?: () => void) => void;
  }

  interface ExpressFactory {
    (): App;
    json: () => any;
  }

  const express: ExpressFactory;
  export default express;
}

declare module "cors" {
  const cors: () => any;
  export default cors;
}

declare const process: {
  env: Record<string, string | undefined>;
};
