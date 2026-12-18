import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { getRouteByPathname } from './routes';
import {
  attemptChunkRecoveryReload,
  isSubpageRoute,
  loadSubpage,
  SubpageComponentMap,
  SubpageRoute,
} from './pageLoaders';

const rootEl = document.getElementById('root')!;
const initialPath = window.location.pathname;
const initialRoute = getRouteByPathname(initialPath).key;

const hasPrerenderedContent =
  rootEl.childElementCount > 0 ||
  (rootEl.firstChild !== null && rootEl.firstChild.nodeType === Node.ELEMENT_NODE);

function mountApp(
  initialResolvedPages?: SubpageComponentMap,
  initialLoadErrorRoute?: SubpageRoute | null
) {
  const appElement = (
    <App
      initialPath={initialPath}
      initialResolvedPages={initialResolvedPages}
      initialLoadErrorRoute={initialLoadErrorRoute}
    />
  );

  if (hasPrerenderedContent) {
    hydrateRoot(rootEl, appElement);
  } else {
    createRoot(rootEl).render(appElement);
  }
}

async function bootstrap() {
  if (!isSubpageRoute(initialRoute)) {
    mountApp();
    return;
  }

  try {
    const loadedComponent = await loadSubpage(initialRoute);
    mountApp({ [initialRoute]: loadedComponent } as SubpageComponentMap);
  } catch {
    const reloaded = attemptChunkRecoveryReload(window.location.href);
    if (!reloaded) {
      mountApp(undefined, initialRoute);
    }
  }
}

void bootstrap();
