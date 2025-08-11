import express, {Request, Response, NextFunction} from 'express';
// import {BookController} from "../controllers/BookController.ts";
import * as controller from '../controllers/BookController.ts';
import {BookDtoSchema} from "../validation/joiSchemas.ts";
import {bodyValidation} from "../validation/bodyValidation.ts";

export const bookRouter = express.Router();

// const controller = new BookController();
//
// bookRouter.post('/', (req:Request, res:Response) => {
//     controller.addBook(req,res);
// })
//
// bookRouter.get('/', (req:Request, res:Response) => {
//     controller.getAllBooks(req,res);
// })
//
// bookRouter.get('/genre', (req:Request, res:Response) => {
//     controller.getBooksByGenre(req,res);
// })
//
// bookRouter.patch('/pickup', (req:Request, res:Response) => {
//     controller.pickUpBook(req,res);
// })
//
// bookRouter.patch('/return', (req:Request, res:Response) => {
//     controller.returnBook(req,res);
// })
//
// bookRouter.delete('/remove', (req:Request, res:Response) => {
//     controller.removeBook(req,res);
// })

bookRouter.get('/', controller.getAllBooks);
bookRouter.post('/', bodyValidation(BookDtoSchema), controller.addBook);
bookRouter.delete('/',controller.removeBook);
bookRouter.patch('/pickup',controller.pickUpBook);
bookRouter.patch('/return',controller.returnBook);
bookRouter.get('/genre', controller.getBooksByGenre);