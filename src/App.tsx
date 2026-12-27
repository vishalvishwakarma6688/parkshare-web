import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteShell } from '@/components/layout/SiteShell';
import { ROUTES } from '@/constants';
import { ContactPage } from '@/pages/ContactPage';
import { ExplorePage } from '@/pages/ExplorePage';
import { FaqPoliciesPage } from '@/pages/FaqPoliciesPage';
import { FeaturesPage } from '@/pages/FeaturesPage';
import { HomePage } from '@/pages/HomePage';
import { HostsPage } from '@/pages/HostsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteShell />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.EXPLORE} element={<ExplorePage />} />
          <Route path={ROUTES.FEATURES} element={<FeaturesPage />} />
          <Route path={ROUTES.HOSTS} element={<HostsPage />} />
          <Route path={ROUTES.FAQ} element={<FaqPoliciesPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
