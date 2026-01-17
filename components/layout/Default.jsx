import React from 'react'
import Navbar from '../common/navbar';
import Footer from '../common/footer';

function DefaultLayout({ children }) {
    return (
        <div className='w-full space-y-5'>
            <Navbar />
            <div className='w-9/12 min-h-[calc(100vh-80px)] m-auto space-y-10'>
                {children}
                <Footer />
            </div>
        </div>

    )
}

export default DefaultLayout;