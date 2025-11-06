import React, { useState } from 'react';
import type { Comment } from '../../types';
import { Button } from '../ui/Button';

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (text: string) => void;
}

const timeSince = (date: string): string => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "m";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "min";
    return "just now";
}

export const CommentSection: React.FC<CommentSectionProps> = ({ comments, onAddComment }) => {
  const [newComment, setNewComment] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-stone-200">
      <div className="space-y-4">
        {comments.length > 0 ? (
            comments.map(comment => (
                <div key={comment.id} className="flex items-start gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-stone-200 flex-shrink-0 flex items-center justify-center font-bold text-stone-500 text-xs">
                        {comment.author.charAt(0)}
                    </div>
                    <div>
                        <div className="bg-stone-100 rounded-lg px-3 py-2">
                            <p className="font-semibold text-stone-800">{comment.author}</p>
                            <p className="text-stone-600">{comment.text}</p>
                        </div>
                        <p className="text-xs text-stone-400 mt-1 pl-1">{timeSince(comment.timestamp)}</p>
                    </div>
                </div>
            ))
        ) : (
            <p className="text-sm text-stone-500 text-center py-2">No comments yet. Be the first!</p>
        )}
      </div>
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 block w-full px-3 py-2 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-rose-500 focus:border-rose-500"
          aria-label="Add a comment"
        />
        <Button type="submit" className="px-4 py-2 text-sm" disabled={!newComment.trim()}>
          Post
        </Button>
      </form>
    </div>
  );
};
