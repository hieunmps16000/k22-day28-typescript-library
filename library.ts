// -------------------
// 1. Định nghĩa kiểu
// -------------------
type BookStatus = "available" | "borrowed";

interface Book {
    readonly id: number;
    title: string;
    author: string;
    status: BookStatus;
    year?: number;
}

interface EBook extends Book {
    fileSize: number;
}

type Member = {
    name: string;
    contact: {
        email: string;
        phone?: string;
    };
};

type BorrowRecord = readonly [bookId: number, memberName: string, days: number];

// -------------------
// 2. Dữ liệu
// -------------------
const ebook: EBook = {
    id: 4,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    status: "available",
    year: 2011,
    fileSize: 1412,
};

const books: Book[] = [
    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        status: "available",
        year: 2018,
    },
    {
        id: 2,
        title: "Why We Sleep: Unlocking the Power of Sleep and Dreams",
        author: "Matthew Walker",
        status: "available",
        year: 2017,
    },
    {
        id: 3,
        title: "The Subtle Art of Not Giving a F*ck",
        author: "Mark Manson",
        status: "available",
        year: 2016,
    },
    ebook,
];

const john: Member = {
    name: "John",
    contact: {
        email: "john4986@gmail.com",
    },
};

const records: BorrowRecord[] = [];

// 3. Viết hàm
// ------------------------------------------------------------------------------
// 3.1: addBooks(...newBooks: Book[]): thêm sách vào books, không trả về giá trị.
// ------------------------------------------------------------------------------

function addBooks(...newBooks: Book[]): void {
    const ids = new Set(books.map((book) => book.id));
    for (const { id } of newBooks) {
        if (ids.has(id)) fail(`Trùng ID: ${id}`);
        ids.add(id);
    }
    books.push(...newBooks);
}

// ----------------------------------------------------------------------------------------------------
// 3.2: findByTitle(keyword: string): trả về mảng sách có tên chứa từ khóa, không phân biệt hoa thường.
// ----------------------------------------------------------------------------------------------------
function findByTitle(keyword: string): Book[] {
    return books.filter((book) =>
        book.title.toLowerCase().includes(keyword.toLowerCase()),
    );
}

// console.log(findByTitle("sleep"));

// -------------------------------------------------------------------------------------------------------------------
// 3.3: formatBook(book: Book, prefix = "Sách"): trả về chuỗi, ví dụ Sách: Dế Mèn phiêu lưu ký (Tô Hoài) - available.
// -------------------------------------------------------------------------------------------------------------------
function formatBook(book: Book, prefix = "Sách"): string {
    return `${prefix}: ${book.title} (${book.author}) - ${book.status}`;
}

// console.log(formatBook(books[1], "Cuốn"));

// -------------------------------------------------------------------------------------------------------------------
// 3.4: borrowBook(bookId: number, member: Member, days?: number): nếu có sách và đang available thì đổi sang borrowed,
// thêm một BorrowRecord (không truyền days thì là 7) và trả về true; ngược lại trả về false.
// -------------------------------------------------------------------------------------------------------------------
function borrowBook(bookId: number, member: Member, days?: number): boolean {
    if (days !== undefined && days <= 0) return false;

    const book = books.find(
        (book) => book.id === bookId && book.status === "available",
    );
    if (!book) return false;
    book.status = "borrowed";
    records.push([book.id, member.name, days ?? 7]);
    return true;
}

console.log(borrowBook(4, john, 3));
console.log(borrowBook(4, john, 3));
console.log(borrowBook(99, john));
// console.log(borrowBook(99, john, 0));
// console.table(records);

// -----------------------------------------------------------------------------------
// 3.5: fail(message: string): ném lỗi, kiểu trả về never. Dùng khi thêm sách trùng id.
// -----------------------------------------------------------------------------------
function fail(message: string): never {
    throw new Error(message);
}

try {
    addBooks(
        {
            id: 1,
            title: "Test book 1",
            author: "ABC",
            status: "available",
        },
        {
            id: 1,
            title: "Test book 2",
            author: "ABC",
            status: "available",
        },
    );
} catch (error) {
    console.error(error instanceof Error ? error.message : error);
}

// 3.6 loadBooks(): hàm async, trả về Promise<Book[]>
async function loadBooks(): Promise<Book[]> {
    return books;
}

// loadBooks().then((result) => console.log(result));
// books[0].id = 99
