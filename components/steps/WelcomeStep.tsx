
import React from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface WelcomeStepProps {
  onStart: () => void;
}

export const WelcomeStep: React.FC<WelcomeStepProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto animate-fade-in">
      <Card className="w-full">
        <h2 className="text-3xl font-bold text-stone-800 mb-4">Find Your Perfect Colors</h2>
        <p className="text-stone-600 mb-6 text-lg">
          Stop guessing and start glowing. Our AI analyzes your unique features to reveal the color palette that enhances your natural beauty. Get personalized recommendations for fashion and makeup in just a few steps.
        </p>
        <div className="mt-8">
          <Button onClick={onStart} size="lg">
            Get Started
          </Button>
        </div>
      </Card>
    </div>
  );
};
