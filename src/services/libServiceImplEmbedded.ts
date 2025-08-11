import {LibService} from "./libService.ts";
import {Book, BookGenres, BookStatus} from "../model/Book.ts";
import {HttpError} from "../errorHandler/HttpError.ts";

export class libServiceImplEmbedded implements LibService {
    private books: Book[] = [];

    addBook(book: Book): boolean {
        console.log("book")
        const index = this.books.findIndex(item => item.id === book.id)
        if(index === -1) {
            this.books.push(book);
            return true
        }
        return false;
    }

    getAllBooks(): Book[] {
        return [...this.books];
    }

    getBooksByGenre(genre: BookGenres): Book[] {
        return this.books.filter(book => book.genre === genre);
    }

    pickUpBook(id: string, reader: string): void {
        const book = this.books.find(book => book.id === id);
        if (!book) {
            throw new HttpError(404, 'Book not found')
        }
        if (book.status !== BookStatus.ON_STOCK) {
            throw new HttpError(400, "Book is not available");
        }
        book.status = BookStatus.ON_STOCK;
        book.pickList.push({
            reader,
            pick_date: new Date().toISOString(),
            return_date:""
        })
    }

    removeBook(id: string): Book {
        const book = this.getBookById(id);
        if (book.status === BookStatus.ON_HAND) {
            throw new HttpError(400, "Cannot remove book that is on hand");
        }
        book.status = BookStatus.REMOVED;
        return book;
    }

    returnBook(id: string): void {
        const book = this.getBookById(id);
        if (book.status !== BookStatus.ON_HAND)
            throw new HttpError(400, "Book is not on hand");
        book.pickList[book.pickList.length-1].return_date = new Date().toISOString();
        book.status = BookStatus.ON_STOCK;
    }

    getBookById(id: string) {
        const res = this.books.find(b => b.id === id);
        if(!res) throw new HttpError(404, `Book with id ${id} not found`);
        return res;
    }



}

export const libService = new libServiceImplEmbedded();