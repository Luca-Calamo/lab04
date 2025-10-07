import { useState } from 'react';

function Book({ book, onRemove }) {
    const [selected, setSelected] = useState(false);

    const handleSelect = () => {
        setSelected((prev) => !prev);
    };

    const handleRemoveClick = (e) => {
        e.stopPropagation();
        onRemove();
    };

    return (
        <div
            className={`container ${selected ? 'selected' : ''}`}
            onClick={handleSelect}
        >
            <div className='image'>
                <img src={book.image} alt={book.title} />
            </div>
            <div className='info'>
                <h3>{book.title}</h3>
                <p className='price'>{book.price}</p>
            </div>
            <button className='learn-more'>
                <a
                    className='book-link'
                    href={book.url}
                    target='_blank'
                    rel='noreferrer'
                >
                    Learn More
                </a>
            </button>
        </div>
    );
}

export default Book;
