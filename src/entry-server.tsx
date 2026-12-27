import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { InstallationReplacementPage } from './pages/InstallationReplacementPage';
import { DrainSewerPage } from './pages/DrainSewerPage';
import { NewConstructionPage } from './pages/NewConstructionPage';
import { MaintenanceInspectionPage } from './pages/MaintenanceInspectionPage';
import { ReviewPage } from './pages/ReviewPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import type { SubpageComponentMap } from './pageLoaders';

const SSR_RESOLVED_PAGES: SubpageComponentMap = {
  'installation-replacement': InstallationReplacementPage,
  'drain-sewer': DrainSewerPage,
  'new-construction': NewConstructionPage,
  'maintenance-inspection': MaintenanceInspectionPage,
  review: ReviewPage,
  'privacy-policy': PrivacyPolicyPage,
};

export function render(pathname: string): string {
  return renderToString(
    <App initialPath={pathname} initialResolvedPages={SSR_RESOLVED_PAGES} />
  );
}
