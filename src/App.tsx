import DetailsPage from '@/pages/DetailsPage.component';
import HomePage from '@/pages/HomePage.component';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/details/:id" element={<DetailsPage />} />
            </Routes>
        </Router>
    );
}

export default App;
