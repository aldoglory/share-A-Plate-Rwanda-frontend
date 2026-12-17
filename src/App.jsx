import { Routes, Route } from 'react-router';
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from './pages/NotFoundPage';
import FoodTypePage from './pages/FoodTypePage';
import CollectionPointPage from './pages/collectionPointPage';
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="food-types" element ={<FoodTypePage />} />
      <Route path="collection-points" element={<CollectionPointPage/>}/>
      <Route path="*" element={<NotFoundPage />} />
   
      </Route>
      </Routes>
  );
}
