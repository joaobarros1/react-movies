import { useState, useEffect } from 'react';
import type { Movie } from '@/models/models';
import useDebounce from '@/hooks/useDebounce.hook';

const useSearchMovies = (query: string) => {
    const [results, setResults] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const debouncedQuery = useDebounce(query, 300);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            setError(null);
            try {
                const apiKey = import.meta.env.VITE_TMDB_API_KEY;
                const fetchUrl = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(debouncedQuery)}`;

                const response = await fetch(fetchUrl);

                if (!response.ok) {
                    throw new Error(`API error: ${response.status}`);
                }
                const data = await response.json();
                setResults(data.results || []);
            } catch (err) {
                const errorMsg = err instanceof Error ? err.message : 'An error occurred';
                console.error('Fetch error:', errorMsg);
                setError(errorMsg);
                setResults([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, [debouncedQuery]);

    return { results, loading, error };
};

export default useSearchMovies;
