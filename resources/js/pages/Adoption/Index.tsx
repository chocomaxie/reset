import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Adoption',
        href: '/adoption',
    },
];

export default function Index() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const { data, setData, post, processing, errors } = useForm({
        pname: '',
        gender: '',
        age: '',
        color: '',
        description: '',
        image: null,
    });

    // Image Preview
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // Handle image change and preview
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string); // Set image preview
                setData('image', file); // Store file in form data
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(data);
        post(route('adoption.store'), {
            onSuccess: () => {
                closeModal();
            }
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Adoption" />
            <div>
                <button className={'absolute right-5 bottom-5 rounded-full p-2 text-white bg-blue-500 hover:bg-blue-700 cursor-pointer transition-all'} onClick={openModal}>
                    <Plus size={35}/>
                </button>

                {isModalOpen && (
                    <div className='fixed inset-0 z-50 flex min-h-screen items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-2 sm:p-4" role="dialog" aria-modal="true"'>
                        <div className='relative w-full sm:max-w-md md:max-w-lg lg:max-w-xl rounded-t-2xl sm:rounded-2xl bg-violet-50 p-4 sm:p-6 shadow-2xl outline-none dark:bg-gray-900 h-[90vh] sm:h-auto max-h-[90vh] sm:max-h-[80vh] overflow-y-auto overscroll-contain'>
                            <button onClick={closeModal} className="absolute right-3 top-3 rounded-lg p-2 text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800">
                                <X className="h-5 w-5"/>
                            </button>
                            <h2 className="mb-4 text-lg sm:text-xl font-semibold">Add Pet to Adopt</h2>
                            <form onSubmit={handleSubmit} className='space-y-4'>
                                <div>
                                    <label htmlFor="p-name" className="mb-1 block text-sm font-medium">Pet Name</label>
                                    <input id='p-name' className="block w-full rounded-lg border px-3 py-2" value={data.pname} onChange={(e) => setData('pname', e.target.value)} />
                                </div>
                                <fieldset>
                                    <legend className="mb-1 block text-sm font-medium">Gender</legend>
                                    <div className="flex flex-wrap items-center gap-6">
                                    <label className="inline-flex items-center gap-2"><input type="radio" name="gender" value="male" onChange={(e)=>setData('gender', e.target.value)} className="h-4 w-4"/> Male</label>
                                    <label className="inline-flex items-center gap-2"><input type="radio" name="gender" value="female" onChange={(e)=>setData('gender', e.target.value)} className="h-4 w-4"/> Female</label>
                                    </div>
                                </fieldset>
                                <div>
                                    <label htmlFor="age" className="mb-1 block text-sm font-medium">Age</label>
                                    <input type='number' id='age' min={0} max={25} required className="block w-full rounded-lg border px-3 py-2" value={data.age} onChange={(e)=>setData('age', e.target.value)} />
                                </div>
                                <div>
                                    <label htmlFor="color" className="mb-1 block text-sm font-medium">Color</label>
                                    <input id="color" required className="block w-full rounded-lg border px-3 py-2" value={data.color} onChange={(e)=>setData('color', e.target.value)}/>
                                </div>
                                <div>
                                    <label htmlFor="description" className="mb-1 block text-sm font-medium">Description</label>
                                    <textarea id="description" rows={4} required className="block w-full rounded-lg border px-3 py-2" value={data.description} onChange={(e)=>setData('description', e.target.value)} />
                                </div>
                                <div>
                                    <label htmlFor="image" className="mb-1 block text-sm font-medium">Upload Image</label>
                                    <input id="image" type="file" accept="image/*" required onChange={handleImageChange} className="block w-full text-sm"/>
                                    {imagePreview && (
                                        <div className="mt-3 overflow-hidden rounded-lg border">
                                            <img src={imagePreview} className="max-h-60 w-full object-cover" />
                                        </div>
                                    )}
                                </div>
                                <div className="mt-6 flex items-center justify-end gap-2">
                                    <button type="button" onClick={closeModal} className="rounded-full border px-4 py-2">Cancel</button>
                                    <button type="submit" disabled={processing} className="rounded-full bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">{processing ? 'Saving…' : 'Submit'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}


            </div>
        </AppLayout>

    );
}
