import { Input } from '@chakra-ui/react';

interface SearchBarProps {
    query: string;
    onQueryChange: (query: string) => void;
}

const SearchBar = ({ query, onQueryChange }: SearchBarProps) => {
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        onQueryChange(event.target.value);
    };

    return (
        <div className="search-bar">
            <Input type="text" placeholder="Search movies..." value={query} onChange={handleInputChange} />
        </div>
    );
};

export default SearchBar;
