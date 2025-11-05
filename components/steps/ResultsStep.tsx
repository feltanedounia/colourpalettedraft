import React from 'react';
import type { AnalysisResult } from '../../types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface ResultsStepProps {
  result: AnalysisResult;
  image: File;
  onRestart: () => void;
}

export const ResultsStep: React.FC<ResultsStepProps> = ({ result, image, onRestart }) => {
  const imageUrl = URL.createObjectURL(image);
  const colors = result.colors;
  const numColors = colors.length;
  const angleStep = 360 / numColors;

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
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-4 border-white shadow-xl" 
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
            {result.fashionRecommendations.map(rec => (
              <div key={rec.item} className="flex flex-col sm:flex-row items-start gap-4 p-4 bg-stone-50 rounded-lg shadow-sm">
                <img 
                  src={rec.imageUrl} 
                  alt={rec.item} 
                  className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-md flex-shrink-0" 
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100x100?text=Image+Not+Found'; }}
                />
                <div>
                  <h4 className="font-semibold text-stone-700">{rec.item}</h4>
                  <p className="text-stone-600 text-sm mt-1">{rec.description}</p>
                </div>
              </div>
            ))}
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

      <div className="text-center pt-4">
        <Button onClick={onRestart} variant="secondary">Start Over</Button>
      </div>
    </div>
  );
};