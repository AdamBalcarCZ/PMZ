const readline = require("readline-sync");

class Book {
    constructor(title, pages) {
        this.title = title;
        this.pages = pages;
    }

    printInfo() {
        console.log(`${this.title} (${this.pages} stran)`);
    }
}

const books = [];

function addBook() {
    const title = readline.question("Nazev knihy: ");
    const pages = Number(readline.question("Pocet stran: "));
    books.push(new Book(title, pages));
}

function printBooks() {
    books.forEach(b => b.printInfo());
}

function longestBook() {
    const max = books.reduce((prev, curr) =>
        prev.pages > curr.pages ? prev : curr
    );
    console.log("Nejdelsi kniha:");
    max.printInfo();
}

addBook();
addBook();
printBooks();
longestBook();