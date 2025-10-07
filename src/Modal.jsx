import { useRef } from 'react';

function Modal({ btnLabel, btnClassName, children }) {
    const modelRef = useRef();

    function openModal() {
        modelRef.current.showModal();
    }

    return (
        <>
            <button onClick={openModal} className={btnClassName}>
                {btnLabel}
            </button>
            <dialog ref={modelRef}>{children}</dialog>
        </>
    );
}
export default Modal;
