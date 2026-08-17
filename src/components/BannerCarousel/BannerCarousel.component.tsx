import type { Movie } from '@/models/models';
import { movieService } from '@/services/movies.service';
import { Carousel, IconButton, Box, Heading } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

const BannerCarousel = () => {
    const [results, setResults] = useState<Movie[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUpcomingMovies = async () => {
            setLoading(true);
            setError(null);
            try {
                const upcomingMovies = await movieService.getUpcomingMovies();
                setResults(upcomingMovies.at(0) ? upcomingMovies.slice(0, 3) : []);
            } catch (error) {
                console.error('Error fetching upcoming movies:', error);
                setError('Error fetching upcoming movies');
            } finally {
                setLoading(false);
            }
        };
        fetchUpcomingMovies();
    }, []);

    return (
        <Box w="100%" maxW="md" mx="auto" mt={4}>
            <Heading as="h2" size="lg" mb={4} textAlign="center">
                Upcoming Movies
            </Heading>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && results && results.length === 0 && <p>No upcoming movies found.</p>}
            {!loading && !error && results && results.length > 0 && <CarouselComponent results={results} />}
        </Box>
    );
};

const CarouselComponent = ({ results }: { results: Movie[] }) => {
    return (
        <Carousel.Root slideCount={results?.length || 0} maxW="md" mx="auto">
            <Carousel.ItemGroup>
                {results?.map((movie: Movie, index: number) => (
                    <Carousel.Item key={index} index={index}>
                        <Box w="100%" h="300px" rounded="lg" fontSize="2.5rem">
                            {movie.poster_path ? (
                                <Box w="100%" h="100%">
                                    <img
                                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                        alt={movie.title}
                                        style={{ width: '100%', height: '80%', objectFit: 'cover' }}
                                    />
                                    <h2 style={{ fontSize: '1.5rem', margin: '1rem 0' }}>{movie.title}</h2>
                                </Box>
                            ) : (
                                <Box
                                    w="100%"
                                    h="100%"
                                    bg="gray.200"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                >
                                    <h2 style={{ fontSize: '1.25rem', margin: '1rem 0' }}>No Image Available</h2>
                                </Box>
                            )}
                        </Box>
                    </Carousel.Item>
                ))}
            </Carousel.ItemGroup>

            <Carousel.Control justifyContent="center" gap="4">
                <Carousel.PrevTrigger asChild>
                    <IconButton size="xs" variant="ghost">
                        <LuChevronLeft />
                    </IconButton>
                </Carousel.PrevTrigger>

                <Carousel.Indicators />

                <Carousel.NextTrigger asChild>
                    <IconButton size="xs" variant="ghost">
                        <LuChevronRight />
                    </IconButton>
                </Carousel.NextTrigger>
            </Carousel.Control>
        </Carousel.Root>
    );
};

export default BannerCarousel;
