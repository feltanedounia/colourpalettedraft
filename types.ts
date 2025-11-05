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
  imageUrl: string;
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
  fashionRecommendations: Recommendation[];
  foundationRecommendations: FoundationRecommendation[];
}