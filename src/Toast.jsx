

function Toast({ showToast, password }) {
    return (
        <>
            <div className={`fixed top-8 right-4 w-fit m-auto bg-emerald-800/80 text-center text-white px-8 py-2 ${showToast ? 'block' : 'hidden'}`} >
                Password has been selected successfully - 
                    <strong className="block text-left">
                        {password}
                    </strong>
            </div >
        </>
    )
}

export default Toast