import {LibService} from "../services/libService.ts";
import {libService, libServiceImplEmbedded} from "../services/libServiceImplEmbedded.ts";
import {Response, Request} from "express";
import {Book, BookDto, BookGenres} from "../model/Book.ts";
import {HttpError} from "../errorHandler/HttpError.ts";
import {convertBookDtoToBook} from "../utils/tools.ts";

// export class BookController {
//     private libService:LibService = new libServiceImplEmbedded();

    export const addBook = (req:Request, res:Response)=> {
        const dto = req.body as BookDto;
        const book:Book = convertBookDtoToBook(dto);

        const result = libService.addBook(book);
        if(result) res.status(201).json(book)
        else throw  new HttpError(409, 'Book not added');
    }

export const getAllBooks = (req:Request, res:Response)=> {
        const result = libService.getAllBooks();
        res.json(result);
    }

export const getBooksByGenre = (req:Request, res:Response)=> {
        const genre = req.query.genre as BookGenres;
        const result = libService.getBooksByGenre(genre);
        res.json(result);
    }

export const pickUpBook=(req:Request, res:Response)=> {
        const { id, reader } = req.body;
        libService.pickUpBook(id, reader);
        res.status(200).send("Book picked up successfully");
    }

export const returnBook= (req:Request, res:Response)=> {
        const { id } = req.body;
        libService.returnBook(id);
        res.status(200).send("Book returned successfully");
    }

export const removeBook = (req:Request, res:Response)=> {
        const { id } = req.body;
        const result = libService.removeBook(id);
        res.json(result);
    }


// }