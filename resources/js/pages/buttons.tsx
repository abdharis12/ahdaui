import { Head } from '@inertiajs/react';
import { ReceiptText } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { buttons } from '@/routes';

export default function ButtonsPage() {
    const [message, setMessage] = useState('Klik tombol di bawah');

    return (
        <>
            <Head title="Buttons" />

            <div className="min-h-screen bg-slate-50">
                {/* Page Header */}
                <div className="bg-white border-b border-slate-200">
                    <div className="px-8 py-6">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 border border-blue-100">
                                <ReceiptText className="w-4.5 h-4.5 text-blue-600" />
                            </div>
                            <h1 className="text-xl font-semibold text-slate-800 tracking-tight">
                                All Buttons
                            </h1>
                        </div>
                        <p className="text-sm text-slate-500 ml-12">
                            List of all buttons in the system you can use.
                        </p>
                    </div>
                </div>

                <hr />

                <div className="p-5 space-y-5">
                    <p className="text-sm text-slate-600 dark:text-slate-400">{message}</p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Button className='cursor-pointer' onClick={() => setMessage('Tombol default diklik')}>
                            Default
                        </Button>
                        <Button className='cursor-pointer' variant="secondary" onClick={() => setMessage('Tombol secondary diklik')}>
                            Secondary
                        </Button>
                        <Button className='cursor-pointer' variant="outline" onClick={() => setMessage('Tombol outline diklik')}>
                            Outline
                        </Button>
                        <Button className='cursor-pointer' variant="destructive" onClick={() => setMessage('Tombol destructive diklik')}>
                            Destructive
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Button className='cursor-pointer bg-blue-600 hover:bg-blue-500' onClick={() => setMessage('Tombol default diklik')}>
                            Default
                        </Button>
                        <Button className='cursor-pointer' variant="secondary" onClick={() => setMessage('Tombol secondary diklik')}>
                            Secondary
                        </Button>
                        <Button className='cursor-pointer border-blue-600' variant="outline" onClick={() => setMessage('Tombol outline diklik')}>
                            Outline
                        </Button>
                        <Button className='cursor-pointer' variant="destructive" onClick={() => setMessage('Tombol destructive diklik')}>
                            Destructive
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Button className='cursor-pointer bg-emerald-600 hover:bg-emerald-500' onClick={() => setMessage('Tombol default diklik')}>
                            Default
                        </Button>
                        <Button className='cursor-pointer' variant="secondary" onClick={() => setMessage('Tombol secondary diklik')}>
                            Secondary
                        </Button>
                        <Button className='cursor-pointer border-emerald-600' variant="outline" onClick={() => setMessage('Tombol outline diklik')}>
                            Outline
                        </Button>
                        <Button className='cursor-pointer' variant="destructive" onClick={() => setMessage('Tombol destructive diklik')}>
                            Destructive
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Button className='cursor-pointer bg-violet-600 hover:bg-violet-500' onClick={() => setMessage('Tombol default diklik')}>
                            Default
                        </Button>
                        <Button className='cursor-pointer' variant="secondary" onClick={() => setMessage('Tombol secondary diklik')}>
                            Secondary
                        </Button>
                        <Button className='cursor-pointer border-violet-600' variant="outline" onClick={() => setMessage('Tombol outline diklik')}>
                            Outline
                        </Button>
                        <Button className='cursor-pointer' variant="destructive" onClick={() => setMessage('Tombol destructive diklik')}>
                            Destructive
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

ButtonsPage.layout = {
    breadcrumbs: [
        {
            title: 'Buttons',
            href: buttons(),
        },
    ],
};
