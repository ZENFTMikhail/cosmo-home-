
import type { Metadata } from 'next';
import './globals.css';
import NavigationBar from '@/components/NavBar/NavigationBar';


export const metadata: Metadata = {
    title: 'CosmoHome',
    description: 'CosmoHome - инновационные решения',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
            <body>
                <NavigationBar />
                <main className='pt-16'>
                    {children}
                </main>
            </body>
        </html>
    );
}