import React, { useState } from 'react';
import type { CommunityPost, ColorInfo } from '../../types';
import { Card } from '../ui/Card';
import { CommentSection } from './CommentSection';

interface PostCardProps {
  post: CommunityPost;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
}

const PaletteDisplay: React.FC<{ name: string, colors: ColorInfo[] }> = ({ name, colors }) => (
  <div className="mt-4">
    <p className="text-sm font-semibold text-stone-600 mb-2">Discovered Palette: <span className="text-rose-500">{name}</span></p>
    <div className="flex flex-wrap gap-2">
      {colors.map(color => (
        <div key={color.hex} title={`${color.name} (${color.hex})`} className="w-8 h-8 rounded-full border-2 border-white shadow" style={{ backgroundColor: color.hex }}></div>
      ))}
    </div>
  </div>
);

const timeSince = (date: string): string => {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return Math.floor(seconds) + " seconds ago";
}

export const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment }) => {
  const [showComments, setShowComments] = useState(false);

  return (
    <Card className="w-full">
      <div className="flex items-start gap-4">
        <img src={post.avatarUrl} alt={post.author} className="w-12 h-12 rounded-full bg-stone-200" />
        <div className="flex-1">
          <div className="flex items-baseline gap-2">
            <p className="font-bold text-stone-800">{post.author}</p>
            <p className="text-xs text-stone-500">{timeSince(post.timestamp)}</p>
          </div>
          <p className="mt-2 text-stone-700 whitespace-pre-wrap">{post.text}</p>
          {post.palette && <PaletteDisplay name={post.palette.name} colors={post.palette.colors} />}
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-stone-200 flex items-center gap-6 text-sm text-stone-600">
        <button onClick={() => onLike(post.id)} className="flex items-center gap-1.5 hover:text-rose-500 transition-colors group">
          <svg className="w-5 h-5 group-hover:fill-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          <span>{post.likes}</span>
        </button>
        <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-1.5 hover:text-rose-500 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
          <span>{post.comments.length}</span>
        </button>
      </div>
      {showComments && (
        <CommentSection 
            comments={post.comments} 
            onAddComment={(text) => onComment(post.id, text)}
        />
      )}
    </Card>
  );
};
