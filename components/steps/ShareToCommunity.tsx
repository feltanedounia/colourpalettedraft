import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { communityService } from '../../services/communityService';
import type { UserDetails, AnalysisResult } from '../../types';

interface ShareToCommunityProps {
  userDetails: UserDetails;
  analysisResult: AnalysisResult;
  userImageFile: File;
  onPostSuccess: () => void;
}

export const ShareToCommunity: React.FC<ShareToCommunityProps> = ({ userDetails, analysisResult, userImageFile, onPostSuccess }) => {
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await communityService.addPost(
        message || `I discovered I'm a ${analysisResult.seasonalPalette}! So excited to try out my new colors.`,
        userDetails,
        analysisResult,
        userImageFile
      );
      onPostSuccess();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <h3 className="text-2xl font-bold text-stone-800 mb-2 text-center">Share Your Discovery!</h3>
        <p className="text-stone-600 mb-6 text-center">Share your results with the community and see what others are discovering.</p>
        <div>
          <label htmlFor="share-message" className="block text-sm font-medium text-stone-700">
            Add a message (optional)
          </label>
          <textarea
            id="share-message"
            rows={3}
            className="mt-1 block w-full px-3 py-2 text-base border border-stone-300 focus:outline-none focus:ring-rose-500 focus:border-rose-500 sm:text-sm rounded-md"
            placeholder={`I discovered I'm a ${analysisResult.seasonalPalette}! So excited...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <div className="mt-6 text-center">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sharing...' : 'Share to Community'}
          </Button>
        </div>
      </form>
    </Card>
  );
};
