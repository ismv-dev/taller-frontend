import { Box } from '@mui/material';
import { Navigate, Route, Routes } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomeContainer from './containers/HomeContainer';
import ImplementationContainer from './containers/ImplementationContainer';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      <NavigationBar />
      <main>
        <Routes>
          <Route path="/" element={<HomeContainer />} />
          <Route path="/implementacion" element={<ImplementationContainer />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Box>
  );
}

export default App;
