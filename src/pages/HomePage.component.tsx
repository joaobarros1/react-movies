import type { Movie } from '@/models/models';
import BannerCarousel from '@/components/BannerCarousel/BannerCarousel.component';
import { Container, VStack, Heading, Box, Image, Text, SimpleGrid, Spinner } from '@chakra-ui/react';
import { imageBaseUrl } from '@/constants/constants';
import { useEffect, useState } from 'react';
import { movieService } from '@/services/movies.service';
import SearchBar from '@/components/SearchBar/SearchBar';
import useSearchMovies from '@/hooks/useSearchMovies.hook';

function HomePage() {
    const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
    const [actionMovies, setActionMovies] = useState<Movie[]>([]);
    const [loadingPopular, setLoadingPopular] = useState<boolean>(true);
    const [loadingAction, setLoadingAction] = useState<boolean>(true);
    const [errorPopular, setErrorPopular] = useState<string | null>(null);
    const [errorAction, setErrorAction] = useState<string | null>(null);
    const [query, setQuery] = useState<string>('');

    const { results: searchResults, loading: loadingSearch, error: errorSearch } = useSearchMovies(query);
    const hasSearchResults = query.trim().length > 0 && searchResults.length > 0;

    useEffect(() => {
        const fetchMovies = async () => {
            setLoadingPopular(true);
            setErrorPopular(null);
            try {
                const movies = await movieService.getPopularMovies();
                setPopularMovies(movies);
            } catch (error) {
                setErrorPopular(error instanceof Error ? error.message : 'An error occurred');
            } finally {
                setLoadingPopular(false);
            }
        };
        fetchMovies();
    }, []);

    useEffect(() => {
        const fetchActionMovies = async () => {
            setLoadingAction(true);
            setErrorAction(null);
            try {
                const movies = await movieService.getActionMovies();
                setActionMovies(movies);
            } catch (error) {
                setErrorAction(error instanceof Error ? error.message : 'An error occurred');
            } finally {
                setLoadingAction(false);
            }
        };
        fetchActionMovies();
    }, []);

    const handleMovieClick = (movieId: number) => {
        window.location.href = `/details/${movieId}`;
    };

    return (
        <Container maxW="container.xl" py={8}>
            <VStack gap={12} align="stretch">
                <Heading as="h1" size="2xl" textAlign="center">
                    React Movies
                </Heading>
                <>
                    <SearchBar query={query} onQueryChange={setQuery} />

                    {query.trim().length > 0 && (
                        <VStack align="start" gap={6}>
                            <Heading as="h2" size="lg">
                                Resultados da busca
                            </Heading>
                            {loadingSearch ? (
                                <Spinner />
                            ) : (
                                <SimpleGrid columns={{ base: 2, md: 5 }} gap={4} w="100%">
                                    {searchResults.map((movie: Movie) => (
                                        <Box
                                            key={movie.id}
                                            borderRadius="md"
                                            overflow="hidden"
                                            cursor="pointer"
                                            onClick={() => handleMovieClick(movie.id)}
                                        >
                                            <Image
                                                src={imageBaseUrl + movie.poster_path}
                                                alt={movie.title}
                                                objectFit="cover"
                                                h="250px"
                                                w="100%"
                                            />
                                            <Text fontSize="sm" p={2} fontWeight="bold">
                                                {movie.title}
                                            </Text>
                                            <Text fontSize="xs" px={2} pb={2} color="gray.600">
                                                {movie.vote_average}
                                            </Text>
                                        </Box>
                                    ))}
                                </SimpleGrid>
                            )}
                            {errorSearch && <Text color="red.500">Error: {errorSearch}</Text>}
                            {!loadingSearch && !errorSearch && searchResults.length === 0 && (
                                <Text>Nenhum resultado encontrado.</Text>
                            )}
                        </VStack>
                    )}

                    {!hasSearchResults && (
                        <>
                            <BannerCarousel />
                            <VStack align="start" gap={6}>
                                <Heading as="h2" size="lg">
                                    Populares
                                </Heading>
                                {loadingPopular ? (
                                    <Spinner />
                                ) : (
                                    <SimpleGrid columns={{ base: 2, md: 5 }} gap={4} w="100%">
                                        {popularMovies.map((movie: Movie) => (
                                            <Box
                                                key={movie.id}
                                                borderRadius="md"
                                                overflow="hidden"
                                                cursor="pointer"
                                                onClick={() => handleMovieClick(movie.id)}
                                            >
                                                <Image
                                                    src={imageBaseUrl + movie.poster_path}
                                                    alt={movie.title}
                                                    objectFit="cover"
                                                    h="250px"
                                                    w="100%"
                                                />
                                                <Text fontSize="sm" p={2} fontWeight="bold">
                                                    {movie.title}
                                                </Text>
                                                <Text fontSize="xs" px={2} pb={2} color="gray.600">
                                                    {movie.vote_average}
                                                </Text>
                                            </Box>
                                        ))}
                                    </SimpleGrid>
                                )}
                                {errorPopular && <Text color="red.500">Error: {errorPopular}</Text>}
                            </VStack>

                            <VStack align="start" gap={6}>
                                <Heading as="h2" size="lg">
                                    Ação
                                </Heading>
                                {loadingAction ? (
                                    <Spinner />
                                ) : (
                                    <SimpleGrid columns={{ base: 2, md: 5 }} gap={4} w="100%">
                                        {actionMovies.map((movie: Movie) => (
                                            <Box
                                                key={movie.id}
                                                borderRadius="md"
                                                overflow="hidden"
                                                cursor="pointer"
                                                onClick={() => handleMovieClick(movie.id)}
                                            >
                                                <Image
                                                    src={imageBaseUrl + movie.poster_path}
                                                    alt={movie.title}
                                                    objectFit="cover"
                                                    h="250px"
                                                    w="100%"
                                                />
                                                <Text fontSize="sm" p={2} fontWeight="bold">
                                                    {movie.title}
                                                </Text>
                                                <Text fontSize="xs" px={2} pb={2} color="gray.600">
                                                    {movie.vote_average}
                                                </Text>
                                            </Box>
                                        ))}
                                    </SimpleGrid>
                                )}
                                {errorAction && <Text color="red.500">Error: {errorAction}</Text>}
                            </VStack>
                        </>
                    )}
                </>
            </VStack>
        </Container>
    );
}

export default HomePage;
