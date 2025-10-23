
import React, { useState } from 'react';
import type { Product, UploadedFile } from '../types';
import { generateMockup } from '../services/geminiService';
import { ImageUpload } from './common/ImageUpload';
import { Button } from './common/Button';
import { Spinner } from './common/Spinner';

const PRODUCTS: Product[] = [
  { id: 't-shirt', name: 'T-Shirt', description: 'white t-shirt worn by a person in a bright, modern studio' },
  { id: 'mug', name: 'Mug', description: 'black ceramic coffee mug on a wooden desk' },
  { id: 'hoodie', name: 'Hoodie', description: 'gray hoodie on a clothing rack in a retail store' },
  { id: 'tote-bag', name: 'Tote Bag', description: 'canvas tote bag hanging on a white wall' },
];

const WandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="m15 9-1-1"/><path d="M11.8 17.8 13 19"/><path d="m9 15-1-1"/><path d="M4 20v-1.5a2.5 2.5 0 0 1 2.5-2.5h1.5"/><path d="M20 4v1.5a2.5 2.5 0 0 1-2.5 2.5h-1.5"/>
    </svg>
);

export const MockupGenerator: React.FC = () => {
  const [logoFile, setLogoFile] = useState<UploadedFile | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);

  const handleGeneration = async () => {
    if (!logoFile) {
      setError('Please upload a logo first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const generatedImage = await generateMockup(logoFile.base64, logoFile.mimeType, selectedProduct.description);
      setResultImage(`data:image/jpeg;base64,${generatedImage}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-6">
        <h2 className="text-2xl font-semibold text-white">1. Upload Your Logo</h2>
        <ImageUpload onImageUpload={setLogoFile} label="Logo Image" />

        <h2 className="text-2xl font-semibold text-white pt-4">2. Select a Product</h2>
        <div className="grid grid-cols-2 gap-4">
          {PRODUCTS.map((product) => (
            <button
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className={`p-4 rounded-lg text-left transition-all duration-200 ${
                selectedProduct.id === product.id
                  ? 'bg-purple-600 ring-2 ring-purple-400 shadow-lg'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              <span className="font-bold text-lg">{product.name}</span>
            </button>
          ))}
        </div>
        
        <div className="pt-4">
            <Button onClick={handleGeneration} isLoading={isLoading} disabled={!logoFile} icon={<WandIcon />}>
                Generate Mockup
            </Button>
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg min-h-[400px] flex flex-col justify-center items-center">
        <h2 className="text-2xl font-semibold text-white mb-4">Result</h2>
        <div className="w-full h-96 bg-gray-700/50 rounded-lg flex items-center justify-center relative overflow-hidden">
          {isLoading && <Spinner size="lg" />}
          {error && <p className="text-red-400 text-center px-4">{error}</p>}
          {!isLoading && !error && !resultImage && (
            <p className="text-gray-400">Your generated mockup will appear here</p>
          )}
          {resultImage && (
            <img src={resultImage} alt="Generated mockup" className="w-full h-full object-contain" />
          )}
        </div>
      </div>
    </div>
  );
};
