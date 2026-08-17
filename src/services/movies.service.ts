import type { Movie, MovieDetails } from '@/models/models';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const movieService = {
    getUpcomingMovies: async (): Promise<Movie[]> => {
        const response = await fetch(`${API_BASE_URL}/movie/upcoming?api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch upcoming movies');
        const data = await response.json();
        return data.results;
    },
    getPopularMovies: async (): Promise<Movie[]> => {
        const response = await fetch(`${API_BASE_URL}/movie/popular?api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch popular movies');
        const data = await response.json();
        return data.results;
    },

    getActionMovies: async (): Promise<Movie[]> => {
        const response = await fetch(`${API_BASE_URL}/discover/movie?with_genres=28&api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch action movies');
        const data = await response.json();
        return data.results;
    },

    getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
        const response = await fetch(`${API_BASE_URL}/movie/${movieId}?api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch movie details');
        return response.json();
    },

    getMovieCredits: async (movieId: number): Promise<any> => {
        const response = await fetch(`${API_BASE_URL}/movie/${movieId}/credits?api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch movie credits');
        return response.json();
    },
};
