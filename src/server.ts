import express, {Request, Response, NextFunction} from 'express';
import {PORT} from "./config/libConfig.ts";
import {libRouter} from "./routers/libRouter.ts";
import {errorHandler} from "./errorHandler/errorHandler.ts";
import morgan from "morgan";
import * as fs from "node:fs";

export const launchServer = () => {
    const app = express();
    app.listen(PORT, () => console.log(`Server runs at http://localhost:${PORT}`));

    const logStream = fs.createWriteStream('logs.log', { flags: 'a' });
    app.use(express.json());
    app.use(morgan("dev"));
    app.use(morgan('combined', {stream: logStream}));
    // app.use((req:Request, res:Response, next:NextFunction) => next())
    app.use('/api', libRouter);
    app.use((req,res) => {
        res.status(404).send('Not Found');
    })

    app.use(errorHandler)
}