import React, { useState } from 'react';
import { WelcomeStep } from './components/steps/WelcomeStep';
import { DetailsStep } from './components/steps/DetailsStep';
import { PhotoStep } from './components/steps/PhotoStep';
import { AnalysisStep } from './components/steps/AnalysisStep';
import { ResultsStep } from './components/steps/ResultsStep';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import type { UserDetails, AnalysisResult } from './types';
import { analyzeUserForPalette } from './services/geminiService';

const TOTAL_STEPS = 3;

export default function App() {
  const [step, setStep] = useState(0);
  const [userDetails, setUserDetails] = useState<UserDetails>({
    name: '',
    gender: '',
    employment: '',
  });
  const [userImage, setUserImage] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleWelcome = () => setStep(1);

  const handleDetailsSubmit = (details: UserDetails) => {
    setUserDetails(details);
    setStep(2);
  };

  const handlePhotoSubmit = async (imageFile: File) => {
    setUserImage(imageFile);
    setStep(3);
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeUserForPalette(userDetails, imageFile);
      setAnalysisResult(result);
      setStep(4);
    } catch (err) {
      setError('An error occurred during analysis. Please try again.');
      console.error(err);
      setStep(2); // Go back to photo step on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setUserDetails({
      name: '',
      gender: '',
      employment: '',
    });
    setUserImage(null);
    setAnalysisResult(null);
    setError(null);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return <WelcomeStep onStart={handleWelcome} />;
      case 1:
        return <DetailsStep initialData={userDetails} onSubmit={handleDetailsSubmit} />;
      case 2:
        return <PhotoStep onSubmit={handlePhotoSubmit} onBack={() => setStep(1)} error={error} />;
      case 3:
        return <AnalysisStep />;
      case 4:
        return analysisResult && userImage && <ResultsStep result={analysisResult} image={userImage} onRestart={handleRestart} />;
      default:
        return <WelcomeStep onStart={handleWelcome} />;
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen text-stone-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        {step > 0 && step < 4 && <ProgressBar currentStep={step} totalSteps={TOTAL_STEPS} />}
        <main className="mt-8">
          {renderStep()}
        </main>
      </div>
    </div>
  );
}