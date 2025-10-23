
import React, { useState } from 'react';
import type { UploadedFile } from '../types';
import { generateImageFromText, editImage } from '../services/geminiService';
import { ImageUpload } from './common/ImageUpload';
import { Button } from './common/Button';
import { Spinner } from './common/Spinner';

const WandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="m15 9-1-1"/><path d="M11.8 17.8 13 19"/><path d="m9 15-1-1"/><path d="M4 20v-1.5a2.5 2.5 0 0 1 2.5-2.5h1.5"/><path d="M20 4v1.5a2.5 2.5 0 0 1-2.5 2.5h-1.5"/>
    </svg>
);

const TextToImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [resultImage, setResultImage] = useState<string | null>(null);

    const handleGeneration = async () => {
        if (!prompt) {
            setError('Please enter a prompt.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultImage(null);

        try {
            const generatedImage = await generateImageFromText(prompt);
            setResultImage(`data:image/jpeg;base64,${generatedImage}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="space-y-6">
            <div>
                <label htmlFor="prompt-generate" className="block text-sm font-medium text-gray-300 mb-2">Prompt</label>
                <textarea
                    id="prompt-generate"
                    rows={3}
                    className="w-full bg-gray-700 text-white rounded-md border-gray-600 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="e.g., A futuristic robot cat wearing sunglasses"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
            </div>
            <Button onClick={handleGeneration} isLoading={isLoading} disabled={!prompt} icon={<WandIcon/>}>Generate Image</Button>
            <div className="w-full h-96 bg-gray-700/50 rounded-lg flex items-center justify-center relative overflow-hidden mt-4">
                {isLoading && <Spinner size="lg" />}
                {error && <p className="text-red-400 text-center px-4">{error}</p>}
                {!isLoading && !error && !resultImage && <p className="text-gray-400">Your generated image will appear here</p>}
                {resultImage && <img src={resultImage} alt="Generated from text" className="w-full h-full object-contain" />}
            </div>
        </div>
    );
};

const ImageEditor: React.FC = () => {
    const [imageFile, setImageFile] = useState<UploadedFile | null>(null);
    const [prompt, setPrompt] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [resultImage, setResultImage] = useState<string | null>(null);

    const handleEdit = async () => {
        if (!imageFile) {
            setError('Please upload an image to edit.');
            return;
        }
        if (!prompt) {
            setError('Please enter an editing instruction.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultImage(null);

        try {
            const editedImage = await editImage(imageFile.base64, imageFile.mimeType, prompt);
            setResultImage(`data:image/jpeg;base64,${editedImage}`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <ImageUpload onImageUpload={setImageFile} label="Image to Edit" />
             <div>
                <label htmlFor="prompt-edit" className="block text-sm font-medium text-gray-300 mb-2">Editing Instruction</label>
                <textarea
                    id="prompt-edit"
                    rows={3}
                    className="w-full bg-gray-700 text-white rounded-md border-gray-600 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="e.g., Make the sky look like a sunset, Add a retro filter, Remove the car in the background"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
            </div>
            <Button onClick={handleEdit} isLoading={isLoading} disabled={!imageFile || !prompt} icon={<WandIcon/>}>Apply Edits</Button>
            <div className="w-full h-96 bg-gray-700/50 rounded-lg flex items-center justify-center relative overflow-hidden mt-4">
                {isLoading && <Spinner size="lg" />}
                {error && <p className="text-red-400 text-center px-4">{error}</p>}
                {!isLoading && !error && !resultImage && <p className="text-gray-400">Your edited image will appear here</p>}
                {resultImage && <img src={resultImage} alt="Edited result" className="w-full h-full object-contain" />}
            </div>
        </div>
    );
};

export const ImageStudio: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'generate' | 'edit'>('generate');

  return (
    <div className="max-w-4xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">
        <div className="flex justify-center mb-6 bg-gray-700 rounded-lg p-1">
            <button 
                onClick={() => setActiveMode('generate')}
                className={`w-1/2 py-2 px-4 rounded-md font-semibold transition-colors duration-200 ${activeMode === 'generate' ? 'bg-purple-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}>
                Generate Image
            </button>
            <button 
                onClick={() => setActiveMode('edit')}
                className={`w-1/2 py-2 px-4 rounded-md font-semibold transition-colors duration-200 ${activeMode === 'edit' ? 'bg-purple-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}>
                Edit Image
            </button>
        </div>

        {activeMode === 'generate' ? <TextToImageGenerator /> : <ImageEditor />}
    </div>
  );
};
