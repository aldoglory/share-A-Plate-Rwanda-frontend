import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import FoodTypePage from "./pages/FoodTypePage";
import CollectionPointPage from "./pages/CollectionPointPage";
import RecipientPage from "./pages/RecipientPage";
import DonorPage from "./pages/DonorPage";
import DonorDetailPage from "./pages/DonorDetailPage";
import DonationPage from "./pages/DonationPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="food-types" element={<FoodTypePage />} />
        <Route path="collection-points" element={<CollectionPointPage />} />
        <Route path="recipients" element={<RecipientPage />} />
                <Route path="donors" element={<DonorPage />} />

                <Route path="donors/:id" element={<DonorDetailPage />} />
                        <Route path="donations" element={<DonationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
