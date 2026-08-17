import { Container, Flex, Heading } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { ColorModeButton } from '@/components/ui/color-mode';

const Header = () => {
    return (
        <Container maxW="container.xl" py={4}>
            <Flex align="center" justify="space-between">
                <Link to="/">
                    <Heading size="lg">React Movies</Heading>
                </Link>
                <ColorModeButton />
            </Flex>
        </Container>
    );
};

export default Header;
