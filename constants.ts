import type { Artist, Genre, Movie } from './types';

export const ARTISTS: Artist[] = [
  {
    id: 'ar-rahman',
    name: 'A.R. Rahman',
    role: 'Indian musical composer and record producer.',
    imageUrl: 'https://picsum.photos/id/1012/200/200',
    description: 'Allah Rakha Rahman is an Indian music composer, record producer, singer, songwriter, musician, multi-instrumentalist and philanthropist. Described as the world\'s most prominent and prolific film composer by Time, his works are noted for integrating Indian classical music with electronic music, world music and traditional orchestral arrangements.',
    achievements: ['Academy Award for Best Original Score', 'Grammy Award for Best Compilation Soundtrack for Visual Media'],
    socials: { spotify: '#', youtube: '#', instagram: '#' }
  },
  {
    id: 'raghava-kk',
    name: 'Raghava KK',
    role: 'Explorer and pioneer in the field of "participatory art."',
    imageUrl: 'https://picsum.photos/id/1025/200/200',
    description: 'Raghava KK is a contemporary artist from India. His work spans painting, sculpture, installation, and performance art. He is known for his thought-provoking and often controversial work.',
    achievements: ['Special Achievements if any'],
    socials: { website: '#' }
  },
  {
    id: 'bharti-kher',
    name: 'Bharti Kher',
    role: 'Worked across painting, sculpture and installation',
    imageUrl: 'https://picsum.photos/id/1027/200/200',
    description: 'Bharti Kher is a contemporary artist based in New Delhi, India. Her work is engaged with the female body and the multiplicity of its representations.',
    achievements: ['Special Achievements if any'],
    socials: { website: '#' }
  },
  {
    id: 'jasleen-royal',
    name: 'Jasleen Royal',
    role: 'Indian singer, songwriter and music composer',
    imageUrl: 'https://picsum.photos/id/1005/200/200',
    description: 'Jasleen Royal is an Indian singer, songwriter and composer who sings in Punjabi, Hindi, Bengali, Gujarati as well as in English. She won an award for the Best Indie Song at the MTV Video Music Awards India in 2013.',
    achievements: ['MTV Video Music Award for Best Indie Song'],
    socials: { spotify: '#', youtube: '#', instagram: '#' }
  },
];

export const GENRES: Genre[] = [
  { name: 'Filmmakers', image: 'https://picsum.photos/id/219/400/400' },
  { name: 'Musicians', image: 'https://picsum.photos/id/145/400/400' },
  { name: 'Comedy', image: ['https://picsum.photos/id/56/200/200', 'https://picsum.photos/id/64/200/200', 'https://picsum.photos/id/99/200/200', 'https://picsum.photos/id/103/200/200'] },
  { name: 'Drama', image: ['https://picsum.photos/id/111/200/200', 'https://picsum.photos/id/119/200/200', 'https://picsum.photos/id/137/200/200', 'https://picsum.photos/id/202/200/200'] },
  { name: 'Horror', image: ['https://picsum.photos/id/3/200/200', 'https://picsum.photos/id/30/200/200', 'https://picsum.photos/id/32/200/200', 'https://picsum.photos/id/33/200/200'] },
];

export const MOVIES: Movie[] = [
    { id: 'movie-1', title: 'Irrfan Khan Tribute', imageUrl: 'https://picsum.photos/id/40/400/600' },
    { id: 'movie-2', title: 'Action Packed', imageUrl: 'https://picsum.photos/id/60/400/600' },
    { id: 'movie-3', title: 'Silent Witness', imageUrl: 'https://picsum.photos/id/48/400/600' },
    { id: 'movie-4', title: 'The Great Escape', imageUrl: 'https://picsum.photos/id/96/400/600' },
];

export const MOVIE_CATEGORIES: { title: string; movies: Movie[] }[] = [
  {
    title: 'Documentaries',
    movies: [
      { id: 'doc-1', title: 'Ukraine', imageUrl: 'https://picsum.photos/id/1015/400/600' },
      { id: 'doc-2', title: 'Iceland', imageUrl: 'https://picsum.photos/id/1016/400/600' },
      { id: 'doc-3', title: 'Greece', imageUrl: 'https://picsum.photos/id/1021/400/600' },
      { id: 'doc-4', title: 'Death', imageUrl: 'https://picsum.photos/id/1023/400/600' },
      { id: 'doc-5', title: 'Space', imageUrl: 'https://picsum.photos/id/1024/400/600' },
    ],
  },
  {
    title: 'New Releases',
    movies: [
      { id: 'nr-1', title: 'Farhan Akhtar', imageUrl: 'https://picsum.photos/id/20/400/600' },
      { id: 'nr-2', title: 'Hans Zimmer', imageUrl: 'https://picsum.photos/id/21/400/600' },
      { id: 'nr-3', title: 'Marc Quinn', imageUrl: 'https://picsum.photos/id/22/400/600' },
      { id: 'nr-4', title: 'Dale Chihuly', imageUrl: 'https://picsum.photos/id/23/400/600' },
      { id: 'nr-5', title: 'Gale', imageUrl: 'https://picsum.photos/id/24/400/600' },
    ],
  },
  {
    title: 'Trending Now',
    movies: [
      { id: 'tn-1', title: 'Nolan', imageUrl: 'https://picsum.photos/id/30/400/600' },
      { id: 'tn-2', title: 'AR Rahman', imageUrl: 'https://picsum.photos/id/31/400/600' },
      { id: 'tn-3', title: 'Leonardo', imageUrl: 'https://picsum.photos/id/32/400/600' },
      { id: 'tn-4', title: 'Jessie Reyez', imageUrl: 'https://picsum.photos/id/33/400/600' },
      { id: 'tn-5', title: 'Gulzar', imageUrl: 'https://picsum.photos/id/34/400/600' },
    ],
  },
   {
    title: 'Recommended',
    movies: [
      { id: 'rec-1', title: 'Tejoo Sisters', imageUrl: 'https://picsum.photos/id/41/400/600' },
      { id: 'rec-2', title: 'Zakir Hussain', imageUrl: 'https://picsum.photos/id/42/400/600' },
      { id: 'rec-3', title: 'Anurag Kashyap', imageUrl: 'https://picsum.photos/id/43/400/600' },
      { id: 'rec-4', title: 'W.O.W', imageUrl: 'https://picsum.photos/id/44/400/600' },
      { id: 'rec-5', title: 'Tahrin Khan', imageUrl: 'https://picsum.photos/id/45/400/600' },
    ],
  },
  {
    title: 'Filmmakers',
    movies: [
      { id: 'film-1', title: 'Nolan', imageUrl: 'https://picsum.photos/id/51/400/600' },
      { id: 'film-2', title: 'Quentin', imageUrl: 'https://picsum.photos/id/52/400/600' },
      { id: 'film-3', title: 'Anurag Kashyap', imageUrl: 'https://picsum.photos/id/53/400/600' },
      { id: 'film-4', title: 'Imtiaz Ali', imageUrl: 'https://picsum.photos/id/54/400/600' },
      { id: 'film-5', title: 'Tahrin Khan', imageUrl: 'https://picsum.photos/id/55/400/600' },
    ],
  },
    {
    title: 'Musicians',
    movies: [
      { id: 'mus-1', title: 'Bjork', imageUrl: 'https://picsum.photos/id/61/400/600' },
      { id: 'mus-2', title: 'Zakir Hussain', imageUrl: 'https://picsum.photos/id/62/400/600' },
      { id: 'mus-3', title: 'John Butler', imageUrl: 'https://picsum.photos/id/63/400/600' },
      { id: 'mus-4', title: 'Jessie Reyez', imageUrl: 'https://picsum.photos/id/64/400/600' },
      { id: 'mus-5', title: 'Hans Zimmer', imageUrl: 'https://picsum.photos/id/65/400/600' },
    ],
  },
  {
    title: 'Podcasts',
    movies: [
      { id: 'pod-1', title: 'Radhika Apte', imageUrl: 'https://picsum.photos/id/71/400/600' },
      { id: 'pod-2', title: 'Tahir Kashyap', imageUrl: 'https://picsum.photos/id/72/400/600' },
      { id: 'pod-3', title: 'Vir Das', imageUrl: 'https://picsum.photos/id/73/400/600' },
      { id: 'pod-4', title: 'Nawazuddin Siddiqui', imageUrl: 'https://picsum.photos/id/74/400/600' },
      { id: 'pod-5', title: 'Manish Arora', imageUrl: 'https://picsum.photos/id/75/400/600' },
    ],
  },
];


export const HERO_IMAGES: string[] = Array.from({ length: 20 }, (_, i) => `https://picsum.photos/id/${i + 20}/300/400`);