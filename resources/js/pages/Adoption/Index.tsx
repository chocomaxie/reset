import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Plus, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Adoption',
        href: '/adoption',
    },
];

export default function Index({ adoption }: { adoption: any }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPet, setSelectedPet] = useState<any>(null);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const { data, setData, post, processing, errors } = useForm({
        pname: '',
        gender: '',
        age: '',
        color: '',
        description: '',
        image: null as File | null,
    });

    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
                setData('image', file);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('adoption.store'), {
            onSuccess: () => {
                closeModal();
                setImagePreview(null);
            }
        });
    };

    // Pet detail functions
    const showPetDetails = (pet: any) => {
        setSelectedPet(pet);
    };

    const closePetDetails = () => {
        setSelectedPet(null);
    };

    const getCurrentPetIndex = () => {
        return adoption.data.findIndex((pet: any) => pet.id === selectedPet?.id);
    };

    const navigateToPet = (direction: 'next' | 'prev') => {
        const currentIndex = getCurrentPetIndex();
        let newIndex;

        if (direction === 'next') {
            newIndex = currentIndex < adoption.data.length - 1 ? currentIndex + 1 : 0;
        } else {
            newIndex = currentIndex > 0 ? currentIndex - 1 : adoption.data.length - 1;
        }

        setSelectedPet(adoption.data[newIndex]);
    };

 // Pet detail view
if (selectedPet) {
    const currentIndex = getCurrentPetIndex();
    const prevPet = adoption.data[currentIndex > 0 ? currentIndex - 1 : adoption.data.length - 1];
    const nextPet = adoption.data[currentIndex < adoption.data.length - 1 ? currentIndex + 1 : 0];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${selectedPet.pname} - Adoption`} />
            <div className="container mx-auto px-4 py-8">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8">
                        
                        {/* Image Section */}
                        <div className="flex items-center justify-center bg-gray-100 p-5">
                            <img
                                src={selectedPet.image_url}
                                alt={selectedPet.pname}
                                className="max-h-[500px] w-auto object-contain rounded-lg"
                            />
                        </div>

                        {/* Details Section */}
                        <div className="p-8 flex flex-col justify-between">
                            <div>
                                <h1 className="text-4xl font-bold text-gray-800 mb-6">{selectedPet.pname}</h1>

                                <div className="space-y-4 mb-8">
                                    <div>
                                        <span className="text-gray-600 font-medium">Gender: </span>
                                        <span className="text-gray-800 capitalize">{selectedPet.gender}</span>
                                    </div>

                                    <div>
                                        <span className="text-gray-600 font-medium">Age: </span>
                                        <span className="text-gray-800">{selectedPet.age} years old</span>
                                    </div>

                                    <div>
                                        <span className="text-gray-600 font-medium">Color: </span>
                                        <span className="text-gray-800">{selectedPet.color}</span>
                                    </div>

                                    <div>
                                        <span className="text-gray-600 font-medium">Description: </span>
                                        <p className="text-gray-800 mt-2 leading-relaxed">{selectedPet.description}</p>
                                    </div>
                                </div>

                                <button className="bg-amber-200 hover:bg-amber-300 text-gray-800 font-semibold py-3 px-8 rounded-lg transition-colors mb-8">
                                    Adopt Me
                                </button>
                            </div>

                            {/* Navigation */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <button
                                        onClick={() => navigateToPet('prev')}
                                        className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        <ArrowLeft className="w-5 h-5 mr-2" />
                                        <div className="text-left">
                                            <div className="text-sm">Previous</div>
                                            <div className="font-semibold">{prevPet.pname}</div>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => navigateToPet('next')}
                                        className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        <div className="text-right">
                                            <div className="text-sm">Next</div>
                                            <div className="font-semibold">{nextPet.pname}</div>
                                        </div>
                                        <ArrowRight className="w-5 h-5 ml-2" />
                                    </button>
                                </div>

                                <button
                                    onClick={closePetDetails}
                                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-lg transition-colors"
                                >
                                    Back to Rescue List
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Adoption" />
            <div>
                {/* Add Pet Button */}
                <button
                    className={
                        'fixed right-5 bottom-5 rounded-full p-2 text-white bg-blue-500 hover:bg-blue-700 cursor-pointer transition-all z-50'
                    }
                    onClick={openModal}
                >
                    <Plus size={35} />
                </button>

                {/* Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex min-h-screen items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-2 sm:p-4">
                        <div className="relative w-full sm:max-w-md md:max-w-lg lg:max-w-xl max-h-[90vh] rounded-t-2xl sm:rounded-2xl bg-violet-50 shadow-2xl outline-none dark:bg-gray-900 overflow-hidden">
                            <button
                                onClick={closeModal}
                                className="absolute right-3 top-3 rounded-lg p-2 text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-800 z-10"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            {/* Scrollable content */}
                            <div className="overflow-y-auto max-h-[90vh] p-4 sm:p-6">
                                <h2 className="mb-4 text-lg sm:text-xl font-semibold">Add Pet to Adopt</h2>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="p-name" className="mb-1 block text-sm font-medium">
                                            Pet Name
                                        </label>
                                        <input
                                            id="p-name"
                                            className="block w-full rounded-lg border px-3 py-2"
                                            value={data.pname}
                                            onChange={(e) => setData('pname', e.target.value)}
                                        />
                                    </div>
                                    <fieldset>
                                        <legend className="mb-1 block text-sm font-medium">Gender</legend>
                                        <div className="flex flex-wrap items-center gap-6">
                                            <label className="inline-flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="male"
                                                    checked={data.gender === 'male'}
                                                    onChange={(e) => setData('gender', e.target.value)}
                                                    className="h-4 w-4"
                                                />{' '}
                                                Male
                                            </label>
                                            <label className="inline-flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="female"
                                                    checked={data.gender === 'female'}
                                                    onChange={(e) => setData('gender', e.target.value)}
                                                    className="h-4 w-4"
                                                />{' '}
                                                Female
                                            </label>
                                        </div>
                                    </fieldset>
                                    <div>
                                        <label htmlFor="age" className="mb-1 block text-sm font-medium">
                                            Age
                                        </label>
                                        <input
                                            type="number"
                                            id="age"
                                            min={0}
                                            max={25}
                                            required
                                            className="block w-full rounded-lg border px-3 py-2"
                                            value={data.age}
                                            onChange={(e) => setData('age', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="color" className="mb-1 block text-sm font-medium">
                                            Color
                                        </label>
                                        <input
                                            id="color"
                                            required
                                            className="block w-full rounded-lg border px-3 py-2"
                                            value={data.color}
                                            onChange={(e) => setData('color', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="description" className="mb-1 block text-sm font-medium">
                                            Description
                                        </label>
                                        <textarea
                                            id="description"
                                            rows={4}
                                            required
                                            className="block w-full rounded-lg border px-3 py-2"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="image" className="mb-1 block text-sm font-medium">
                                            Upload Image
                                        </label>
                                        <input
                                            id="image"
                                            type="file"
                                            accept="image/*"
                                            required
                                            onChange={handleImageChange}
                                            className="block w-full text-sm"
                                        />
                                        {imagePreview && (
                                            <div className="mt-3 overflow-hidden rounded-lg border">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-6 flex items-center justify-end gap-2">
                                        <button
                                            type="button"
                                            onClick={closeModal}
                                            className="rounded-full border px-4 py-2"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="rounded-full bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                                        >
                                            {processing ? 'Posting...' : 'Submit'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}

                {/* Displaying All Adoptable Pets */}
<div className="p-4 grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-2">
  {adoption.data.map((pet: any) => (
    <div key={pet.id} className="bg-white p-4 rounded-lg shadow-lg">
      {/* Image wrapper with fixed height */}
      <div className="w-full h-48 overflow-hidden rounded-t-lg flex items-center justify-center">
        <img
          src={pet.image_url}
          alt={pet.pname}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="text-lg font-semibold mt-2">{pet.pname}</h3>
      <button
        onClick={() => showPetDetails(pet)}
        className="mt-2 bg-blue-600 text-white rounded-full px-4 py-2"
      >
        About Me
      </button>
    </div>
  ))}
</div>

            </div>
        </AppLayout>
    );
}
