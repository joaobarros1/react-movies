import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Image, Heading, Text, HStack, VStack, Spinner, Container } from '@chakra-ui/react';
import { movieService } from '@/services/movies.service';
import type { Actor, CrewMember, MovieDetails } from '@/models/models';
import { imageBaseUrl } from '@/constants/constants';

const DetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
    const [movieCredits, setMovieCredits] = useState<any | null>(null);
    const [loadingDetails, setLoadingDetails] = useState<boolean>(true);
    const [loadingCredits, setLoadingCredits] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            setLoadingDetails(true);
            setError(null);
            try {
                const details = await movieService.getMovieDetails(parseInt(id!));
                setMovieDetails(details);
            } catch (error) {
                console.error('Error fetching movie details:', error);
                setError('Error fetching movie details');
            } finally {
                setLoadingDetails(false);
            }
        };
        fetchMovieDetails();
    }, [id]);

    useEffect(() => {
        const fetchMovieCredits = async () => {
            setLoadingCredits(true);
            setError(null);
            try {
                const credits = await movieService.getMovieCredits(parseInt(id!));
                setMovieCredits(credits);
            } catch (error) {
                console.error('Error fetching movie credits:', error);
                setError('Error fetching movie credits');
            } finally {
                setLoadingCredits(false);
            }
        };
        fetchMovieCredits();
    }, [id]);

    if (loadingDetails || loadingCredits) return <Spinner size="xl" />;
    if (error) return <Text>{error}</Text>;
    if (!movieDetails) return <Text>Movie not found</Text>;

    return (
        <Container maxW="container.lg" py={8}>
            <VStack gap={8} align="stretch">
                <HStack gap={8} align="start">
                    <Image
                        src={imageBaseUrl + movieDetails.poster_path}
                        alt={movieDetails.title}
                        borderRadius="md"
                        maxW="300px"
                        objectFit="cover"
                    />
                    <VStack align="start" gap={4} flex={1}>
                        <Heading as="h1" size="2xl">
                            {movieDetails.title}
                        </Heading>
                        <Text fontSize="md" lineHeight="1.6">
                            {movieDetails.overview}
                        </Text>
                        <Text fontWeight="bold">Nota: {movieDetails.vote_average}</Text>
                        <Text fontWeight="bold">
                            Director:{' '}
                            {movieCredits?.crew?.find((person: CrewMember) => person.job === 'Director')?.name}
                        </Text>
                    </VStack>
                </HStack>

                <VStack align="start" gap={4}>
                    <Heading as="h2" size="lg">
                        Elenco
                    </Heading>
                    <HStack gap={6} overflowX="auto" pb={4}>
                        {movieCredits?.cast?.slice(0, 4)?.map((actor: Actor) => (
                            <VStack key={actor.id} gap={2} align="center">
                                <Image
                                    src={imageBaseUrl + actor.profile_path}
                                    alt={actor.name}
                                    borderRadius="full"
                                    boxSize="100px"
                                    objectFit="cover"
                                />
                                <Text fontSize="sm" textAlign="center">
                                    {actor.name}
                                </Text>
                            </VStack>
                        ))}
                    </HStack>
                </VStack>
            </VStack>
        </Container>
    );
};

export default DetailsPage;
