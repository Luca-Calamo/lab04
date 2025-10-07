// import Modal from './Modal';
// import ProductForm from './ProductForm';

// function New(props) {
//     return (
//         <div className='new_grid'>
//             <Modal btnLabel='New' btnClassName='new_container'>
//                 <ProductForm></ProductForm>
//             </Modal>

//             <button className='edit-btn'>Edit</button>
//             <button className='delete-btn'>Delete</button>
//         </div>
//     );
// }

// export default New;
import Modal from './Modal';
import ProductForm from './ProductForm';

function New({ onAdd }) {
    return (
        <div className='new_grid'>
            <Modal btnLabel='New' btnClassName='new_container'>
                {/* Pass the onAdd function and close handler to the form */}
                <ProductForm onAdd={onAdd} />
            </Modal>

            {/* Optional: remove these if not implemented yet */}
            <button className='edit-btn'>Edit</button>
            <button className='delete-btn'>Delete</button>
        </div>
    );
}

export default New;
