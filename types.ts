export interface UserDetails {
  name: string;
  gender: string;
  employment: string;
}

export interface ColorInfo {
  name: string;
  hex: string;
}

export interface Recommendation {
  item: string;
  description: string;
}

export interface FoundationRecommendation {
  brand: string;
  shade: string;
}

export interface AnalysisResult {
  skinTone: string;
  seasonalPalette: string;
  paletteDescription: string;
  colors: ColorInfo[];
  isWearingHijab: boolean;
  fashionRecommendations: Recommendation[];
  foundationRecommendations: FoundationRecommendation[];
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatarUrl: string; // URL to a generic avatar
  timestamp: string;
  text: string;
  palette?: {
    name: string;
    colors: ColorInfo[];
  };
  userImage?: string; // base64 string of the user's photo
  likes: number;
  comments: Comment[];
}