import { useEffect, useState } from 'react';
import { debounceTime } from '@/constants/constants';

const useDebounce = (value: string, delay: number = debounceTime): string => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
};

export default useDebounce;
