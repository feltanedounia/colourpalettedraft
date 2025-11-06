import React, { useState, useEffect } from 'react';
import { communityService } from '../../services/communityService';
import type { CommunityPost } from '../../types';
import { PostCard } from './PostCard';

export const CommunityFeed: React.FC = () => {
    const [posts, setPosts] = useState<CommunityPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPosts = () => {
        setIsLoading(true);
        communityService.getPosts()
            .then(setPosts)
            .catch(() => setError("Failed to load community posts."))
            .finally(() => setIsLoading(false));
    };

    useEffect(() => {
        fetchPosts();
    }, []);
    
    const handleInteraction = (interactionPromise: Promise<CommunityPost[]>) => {
        interactionPromise
            .then(setPosts)
            .catch(() => alert("There was an error. Please try again."));
    }

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-8 h-64">
                <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin mb-4"></div>
                <p className="text-stone-600">Loading Community Feed...</p>
            </div>
        );
    }

    if (error) {
        return <p className="text-center text-red-500">{error}</p>;
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            {posts.map(post => (
                <PostCard 
                    key={post.id} 
                    post={post}
                    onLike={(postId) => handleInteraction(communityService.toggleLike(postId))}
                    onComment={(postId, text) => handleInteraction(communityService.addComment(postId, text))}
                />
            ))}
        </div>
    );
};
