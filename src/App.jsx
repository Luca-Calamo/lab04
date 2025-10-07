import { useState } from 'react';
import Book from './Book';
import Header from './Header';
import New from './New';
import Footer from './Footer';
import booksData from '../data/books.json';

function App() {
    const [books, setBooks] = useState(booksData);

    // const removeBook = (isbn13) => {
    //     setBooks((prevBooks) =>
    //         prevBooks.filter((book) => book.isbn13 !== isbn13)
    //     );
    // };

    const handleBookSubmit = (FormData) => {
        const newBook = {
            ...FormData,
            isbn13: Date.now().toString(),
            price: '$0.00',
            image: 'https://via.placeholder.com/150',
            url: 'https://example.com',
        };
        setBooks((prevBooks) => [newBook, ...prevBooks]);
    };

    return (
        <div className='page'>
            <Header />
            <div className='content'>
                <New title='New' />
            </div>
            <Footer text='Luca Calamo 2025' />
        </div>
    );
}

export default App;
