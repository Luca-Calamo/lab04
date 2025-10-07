function ProductForm() {
    return (
        <div className='form-container'>
            <h2>New Product</h2>
            <form>
                <div className='form-control'>
                    <label>Title</label>
                    <input
                        name='bk-title'
                        type='text'
                        placeholder='Book Title...'
                    />
                </div>
                <div className='form-control'>
                    <label>Author</label>
                    <input name='bk-author' type='text' placeholder='...' />
                </div>
                <div className='form-control'>
                    <label>Publisher</label>
                    <input
                        name='bk-publisher'
                        type='text'
                        placeholder='Publisher...'
                    />
                </div>
                <div className='form-control'>
                    <label>Publication Year</label>
                    <input name='bk-pub-year' type='number' />
                </div>
                <div className='form-control'>
                    <label>Language</label>
                    <input
                        name='bk-language'
                        type='text'
                        placeholder='Language...'
                    />
                </div>
                <div className='form-control'>
                    <label>Pages</label>
                    <input name='bk-pages' type='number' />
                </div>
                <button className='btn primary'>Save</button>
            </form>
        </div>
    );
}
export default ProductForm;

// function ProductForm({ onAdd, onClose }) {
//     function handleSubmit(e) {
//         // e.preventDefault();
//         // const data = new FormData(e.target);

//         const newBook = {
//             id: nanoid(),
//             title: data.get('bk-title'),
//             author: data.get('bk-author'),
//             publisher: data.get('bk-publisher'),
//             publicationYear: data.get('bk-pub-year'),
//             language: data.get('bk-language'),
//             pages: data.get('bk-pages'),
//         };

//         onAdd(newBook); // add book to state
//         e.target.reset();

//         if (onClose) onClose(); // close modal if available
//     }

//     return (
//         <div className='form-container'>
//             <h2>New Book</h2>
//             <form onSubmit={handleSubmit}>
//                 <div className='form-control'>
//                     <label>Title</label>
//                     <input
//                         name='bk-title'
//                         type='text'
//                         placeholder='Book Title...'
//                     />
//                 </div>
//                 <div className='form-control'>
//                     <label>Author</label>
//                     <input name='bk-author' type='text' placeholder='...' />
//                 </div>
//                 <div className='form-control'>
//                     <label>Publisher</label>
//                     <input
//                         name='bk-publisher'
//                         type='text'
//                         placeholder='Publisher...'
//                     />
//                 </div>
//                 <div className='form-control'>
//                     <label>Publication Year</label>
//                     <input name='bk-pub-year' type='number' />
//                 </div>
//                 <div className='form-control'>
//                     <label>Language</label>
//                     <input
//                         name='bk-language'
//                         type='text'
//                         placeholder='Language...'
//                     />
//                 </div>
//                 <div className='form-control'>
//                     <label>Pages</label>
//                     <input name='bk-pages' type='number' />
//                 </div>
//                 <button className='btn primary'>Save</button>
//             </form>
//         </div>
//     );
// }

// export default ProductForm;
