import type { CommunityPost, Comment, AnalysisResult, UserDetails, ColorInfo } from '../types';
import { v4 as uuid } from 'uuid';


const STORAGE_KEY = 'communityPosts';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};


const initialPosts: CommunityPost[] = [
  {
    id: uuidv4(),
    author: 'Chloe M.',
    avatarUrl: `https://api.dicebear.com/8.x/adventurer/svg?seed=Chloe`,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    text: "I always thought I was an 'Autumn' but it turns out I'm a 'Warm Spring'! This explains so much. Loving my new colors!",
    palette: {
      name: 'Warm Spring',
      colors: [
        { name: 'Coral Pink', hex: '#F88379' },
        { name: 'Light Salmon', hex: '#FFA07A' },
        { name: 'Turquoise', hex: '#40E0D0' },
        { name: 'Peach', hex: '#FFDAB9' },
        { name: 'Khaki', hex: '#C3B091' },
        { name: 'Light Sea Green', hex: '#20B2AA' },
        { name: 'Goldenrod', hex: '#DAA520' },
        { name: 'Ivory', hex: '#FFFFF0' },
      ],
    },
    likes: 18,
    comments: [
      { id: uuidv4(), author: 'Liam', text: 'That palette is gorgeous!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
      { id: uuidv4(), author: 'Aria', text: 'Same thing happened to me! Welcome to the spring club!', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
    ],
  },
  {
    id: uuidv4(),
    author: 'Ben R.',
    avatarUrl: `https://api.dicebear.com/8.x/adventurer/svg?seed=Ben`,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    text: "Got my results. 'Cool Winter'. The app suggested some great foundation shades that actually match my skin tone for once. Highly recommend!",
    palette: {
        name: 'Cool Winter',
        colors: [
          { name: 'Royal Blue', hex: '#4169E1' },
          { name: 'Fuchsia', hex: '#FF00FF' },
          { name: 'Emerald Green', hex: '#50C878' },
          { name: 'Pure White', hex: '#FFFFFF' },
          { name: 'Black', hex: '#000000' },
          { name: 'Icy Blue', hex: '#ADD8E6' },
          { name: 'Magenta', hex: '#FF00FF' },
          { name: 'Silver', hex: '#C0C0C0' },
        ],
      },
    likes: 32,
    comments: [],
  },
];

const getPostsFromStorage = (): CommunityPost[] => {
  try {
    const postsJson = localStorage.getItem(STORAGE_KEY);
    if (!postsJson) {
      // If no posts in storage, initialize with mock data
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPosts));
      return initialPosts;
    }
    return JSON.parse(postsJson);
  } catch (error) {
    console.error('Failed to parse posts from localStorage', error);
    return initialPosts;
  }
};

const savePostsToStorage = (posts: CommunityPost[]) => {
  try {
    const postsJson = JSON.stringify(posts);
    localStorage.setItem(STORAGE_KEY, postsJson);
  } catch (error) {
    console.error('Failed to save posts to localStorage', error);
  }
};

export const communityService = {
  getPosts: (): Promise<CommunityPost[]> => {
    return new Promise((resolve) => {
      const posts = getPostsFromStorage();
      // Sort by newest first
      posts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setTimeout(() => resolve(posts), 300); // Simulate network delay
    });
  },

  addPost: async (
    text: string, 
    userDetails: UserDetails,
    analysisResult: AnalysisResult,
    userImageFile: File
  ): Promise<CommunityPost> => {
    const userImageBase64 = await fileToBase64(userImageFile);

    const newPost: CommunityPost = {
      id: uuidv4(),
      author: userDetails.name,
      avatarUrl: `https://api.dicebear.com/8.x/adventurer/svg?seed=${encodeURIComponent(userDetails.name)}`,
      timestamp: new Date().toISOString(),
      text,
      palette: {
        name: analysisResult.seasonalPalette,
        colors: analysisResult.colors,
      },
      userImage: userImageBase64,
      likes: 0,
      comments: [],
    };
    
    const posts = getPostsFromStorage();
    const updatedPosts = [newPost, ...posts];
    savePostsToStorage(updatedPosts);
    return newPost;
  },

  toggleLike: (postId: string): Promise<CommunityPost[]> => {
     return new Promise((resolve) => {
        const posts = getPostsFromStorage();
        const postIndex = posts.findIndex(p => p.id === postId);
        if (postIndex > -1) {
            // This is a simplified like, doesn't track who liked it
            posts[postIndex].likes += 1; 
        }
        savePostsToStorage(posts);
        const updatedPosts = getPostsFromStorage();
        updatedPosts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        resolve(updatedPosts);
    });
  },

  addComment: (postId: string, commentText: string, author: string = 'You'): Promise<CommunityPost[]> => {
    return new Promise((resolve) => {
        const posts = getPostsFromStorage();
        const postIndex = posts.findIndex(p => p.id === postId);
        if (postIndex > -1) {
            const newComment: Comment = {
                id: uuidv4(),
                author,
                text: commentText,
                timestamp: new Date().toISOString(),
            };
            posts[postIndex].comments.push(newComment);
        }
        savePostsToStorage(posts);
        const updatedPosts = getPostsFromStorage();
        updatedPosts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        resolve(updatedPosts);
    });
  },
};
