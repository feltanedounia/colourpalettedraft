import React, { useState, useEffect } from 'react';
import type { AnalysisResult, UserDetails } from '../../types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ShareToCommunity } from './ShareToCommunity';
import { generateFashionImage } from '../../services/geminiService';

interface ResultsStepProps {
  result: AnalysisResult;
  image: File;
  onRestart: () => void;
  userDetails: UserDetails;
  onShare: () => void;
}

const ImagePlaceholder: React.FC = () => (
    <div className="w-full sm:w-24 h-32 sm:h-24 bg-stone-200 rounded-md flex-shrink-0 animate-pulse flex items-center justify-center">
        <svg className="w-8 h-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14"></path></svg>
    </div>
);

const ImageErrorState: React.FC = () => (
    <div className="w-full sm:w-24 h-32 sm:h-24 bg-red-100 rounded-md flex-shrink-0 flex flex-col items-center justify-center text-center">
       <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
       <p className="text-xs text-red-500 mt-1">Image Error</p>
    </div>
);

export const ResultsStep: React.FC<ResultsStepProps> = ({ result, image, onRestart, userDetails, onShare }) => {
  const imageUrl = URL.createObjectURL(image);
  const colors = result.colors;
  const numColors = colors.length;
  const angleStep = 360 / numColors;
  
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [imageGenerationStatus, setImageGenerationStatus] = useState<Record<string, 'loading' | 'loaded' | 'error'>>({});

  useEffect(() => {
    const generateImages = async () => {
      const initialStatus: Record<string, 'loading' | 'loaded' | 'error'> = {};
      result.fashionRecommendations.forEach(rec => {
        initialStatus[rec.item] = 'loading';
      });
      setImageGenerationStatus(initialStatus);

      for (const rec of result.fashionRecommendations) {
        try {
          const imageUrl = await generateFashionImage(
            rec.item,
            rec.description,
            result.seasonalPalette,
            result.isWearingHijab
          );
          setGeneratedImages(prev => ({ ...prev, [rec.item]: imageUrl }));
          setImageGenerationStatus(prev => ({...prev, [rec.item]: 'loaded' }));
        } catch (error) {
          console.error(`Failed to generate image for ${rec.item}`, error);
          setImageGenerationStatus(prev => ({...prev, [rec.item]: 'error' }));
        }
      }
    };

    if (result && result.fashionRecommendations.length > 0) {
      generateImages();
    }
  }, [result]);


  return (
    <div className="space-y-8 animate-fade-in">
      <Card>
        <div className="flex flex-col items-center text-center">
          <p className="text-rose-500 font-semibold">Your Personal Color Palette is</p>
          <h2 className="text-4xl font-bold text-stone-800 mb-2">{result.seasonalPalette}</h2>
          <p className="text-stone-600 mb-4">(Based on an analysis of your skin tone: <span className="font-semibold">{result.skinTone}</span>)</p>
          
          <div className="relative w-96 h-96 my-8">
            <img 
              src={imageUrl} 
              alt="User" 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-4 border-white shadow-xl object-cover" 
            />
            {colors.map((color, index) => {
              const angle = angleStep * index;
              return (
                <div
                  key={color.hex}
                  className="absolute top-1/2 left-1/2 w-20 h-24 -m-10"
                  style={{ transform: `rotate(${angle}deg) translate(150px)` }}
                >
                   <div 
                      className="flex flex-col items-center text-center"
                      style={{ transform: `rotate(-${angle}deg)` }}
                      title={`${color.name} (${color.hex})`}
                   >
                      <div
                          className="w-16 h-16 rounded-full shadow-lg border-2 border-white/50 transition-transform hover:scale-110"
                          style={{ 
                            backgroundColor: color.hex,
                          }}
                      />
                      <p className="text-xs text-stone-700 mt-2 font-mono">{color.hex}</p>
                   </div>
                </div>
              );
            })}
          </div>

          <p className="max-w-2xl mx-auto mt-4 text-stone-600">{result.paletteDescription}</p>
        </div>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-2xl font-bold text-stone-800 mb-6 text-center">Fashion Recommendations</h3>
          <div className="space-y-6">
            {result.fashionRecommendations.map(rec => {
              const status = imageGenerationStatus[rec.item];
              const generatedImageUrl = generatedImages[rec.item];

              return (
              <div key={rec.item} className="flex flex-col sm:flex-row items-start gap-4 p-4 bg-stone-50 rounded-lg shadow-sm">
                {status === 'loading' && <ImagePlaceholder />}
                {status === 'loaded' && generatedImageUrl && (
                    <img 
                      src={generatedImageUrl} 
                      alt={rec.item} 
                      className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-md flex-shrink-0" 
                    />
                )}
                {status === 'error' && <ImageErrorState />}

                <div>
                  <h4 className="font-semibold text-stone-700">{rec.item}</h4>
                  <p className="text-stone-600 text-sm mt-1">{rec.description}</p>
                </div>
              </div>
            )})}
          </div>
        </Card>
        
        <Card>
          <h3 className="text-2xl font-bold text-stone-800 mb-4 text-center">Foundation Recommendations</h3>
           <ul className="space-y-4">
            {result.foundationRecommendations.map(rec => (
              <li key={rec.brand} className="p-4 bg-stone-50 rounded-lg shadow-sm">
                <h4 className="font-semibold text-stone-700">{rec.brand}</h4>
                <p className="text-stone-600 text-sm">{rec.shade}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <ShareToCommunity
        userDetails={userDetails}
        analysisResult={result}
        userImageFile={image}
        onPostSuccess={onShare}
      />

      <div className="text-center pt-4">
        <Button onClick={onRestart} variant="secondary">Start Over</Button>
      </div>
    </div>
  );
};