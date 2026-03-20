import { useState, useCallback } from 'react';
import { NavBar, Button, AppShell } from 'even-toolkit/web';
import type { NavItem } from 'even-toolkit/web';
import { OverviewScreen } from './screens/OverviewScreen';
import { PrimitivesScreen } from './screens/PrimitivesScreen';
import { LayoutScreen } from './screens/LayoutScreen';
import { FeedbackScreen } from './screens/FeedbackScreen';
import { IconsScreen } from './screens/IconsScreen';
import { ChartsScreen } from './screens/ChartsScreen';
import { MediaScreen } from './screens/MediaScreen';
const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'primitives', label: 'Primitives' },
  { id: 'layout', label: 'Layout' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'charts', label: 'Charts' },
  { id: 'media', label: 'Media' },
  { id: 'icons', label: 'Icons' },
];

export function App() {
  const [section, setSection] = useState('overview');
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  }, []);

  return (
    <AppShell
      header={
        <>
          <div className="flex items-center justify-between px-3 pt-2">
            <span className="text-[13px] tracking-[-0.13px] text-text-dim">Even Demo</span>
            <Button variant="ghost" size="sm" onClick={toggleTheme}>
              {isDark ? 'Light' : 'Dark'}
            </Button>
          </div>
          <NavBar items={navItems} activeId={section} onNavigate={setSection} />
        </>
      }
    >
      <div className="px-3 pb-8">
        {section === 'overview' && <OverviewScreen onNavigate={setSection} />}
        {section === 'primitives' && <PrimitivesScreen />}
        {section === 'layout' && <LayoutScreen />}
        {section === 'feedback' && <FeedbackScreen />}
        {section === 'charts' && <ChartsScreen />}
        {section === 'media' && <MediaScreen />}
        {section === 'icons' && <IconsScreen />}
      </div>
    </AppShell>
  );
}
