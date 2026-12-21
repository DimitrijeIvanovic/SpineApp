import type { Book, BookStatus } from "../../types/types";

const STATUS_LABELS: Record<BookStatus, string> = {
  to_read: "To read",
  reading: "Reading",
  read: "Read",
};

const buildBookRow = (book: Book): string => {
  return `
    <tr>
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${STATUS_LABELS[book.status]}</td>
        <td>${book.total_pages ?? "-"}</td>
    </tr>`;
};

export const buildBooksHtml = (books: Book[], title: string): string => {
  const rows = books.map(buildBookRow).join("");

  return `
    <html>
        <body>
            <h1>${title}</h1>
            <p>${books.length} ${books.length === 1 ? "book" : "books"}</p>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Status</th>
                        <th>Pages</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>
        </body>
    </html>
    `;
};
