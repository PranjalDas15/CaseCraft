import React from 'react'
import Sidebar from '../components/ui/Sidebar/Sidebar'

interface MainLayoutProps {
    children: React.ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="w-screen h-screen bg-primary text-text-primary flex overflow-hidden">
            <Sidebar />
            <main className="flex-1 min-w-0 h-full p-3">
                {children}
            </main>
        </div>
    )
}

export default MainLayout