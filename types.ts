
export interface Artist {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  description: string;
  achievements: string[];
  socials: {
    spotify?: string;
    youtube?: string;
    instagram?: string;
    website?: string;
  };
}

export interface Genre {
  name: string;
  image: string | string[];
}

export interface Movie {
  id: string;
  title: string;
  imageUrl: string;
}
