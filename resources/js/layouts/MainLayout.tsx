import React from 'react'
import Sidebar from '../components/ui/Sidebar/Sidebar'
import Header from '@/components/ui/Header'
import { ToastContainer } from 'react-toastify';
import { usePage } from '@inertiajs/react';
import Login from '@/components/PageComponents/Login/Login';

interface MainLayoutProps {
    children: React.ReactNode
}

function MainLayout({ children }: MainLayoutProps) {

    const { props } = usePage();
    const user = props.auth?.user;
    console.log(user)
    return (
        <div className="w-screen h-screen bg-primary text-text-primary flex overflow-hidden">
            <ToastContainer />
            <Sidebar />
            <main className="flex-1 min-w-0 h-full py-3 pl-3 lg:pl-0 pr-3 flex flex-col gap-3">
                <Header />
                {children}
            </main>
        </div>
    )
}

export default MainLayout