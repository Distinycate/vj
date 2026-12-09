import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('Work 3: demo routes, components, guide content, and stores are deleted from runtime', () => {
  const deletedPaths = [
    'src/app/demo/page.tsx',
    'src/app/demo/admin/page.tsx',
    'src/components/demo/DemoGuideMenu.tsx',
    'src/components/demo/DemoGuidedTour.tsx',
    'src/components/demo/DemoToolbar.tsx',
    'src/components/demo/DemoWelcomeModal.tsx',
    'src/components/demo/JudgeExplanation.tsx',
    'src/content/demo-guide.th.ts',
    'src/store/useDemoStore.ts',
    'src/store/useDemoGuideStore.ts',
    'src/lib/demoNavigationContracts.test.ts',
  ];

  for (const path of deletedPaths) {
    assert.equal(existsSync(path), false, `${path} should be deleted`);
  }
});

test('Work 3: legacy /demo URLs redirect safely to login via proxy middleware', () => {
  const proxy = readFileSync('src/proxy.ts', 'utf8');
  assert.match(proxy, /pathname === '\/demo' \|\| pathname\.startsWith\('\/demo\/'\)/);
  assert.match(proxy, /url\.pathname = '\/';[\s\S]*return NextResponse\.redirect\(url\);/);
  assert.match(proxy, /'\/demo', '\/demo\/:path\*'/);
});

test('Work 3: landing page and root layout have no demo impersonation, showcase bio, or global right-click block', () => {
  const home = readFileSync('src/app/page.tsx', 'utf8');
  const layout = readFileSync('src/app/layout.tsx', 'utf8');
  const networkHome = readFileSync('src/app/network/page.tsx', 'utf8');

  assert.doesNotMatch(home, /useDemoStore|demo\.judge|router\.push\('\/demo'\)|โหมดทดลอง|showAboutModal|Innovator Profile/);
  assert.match(home, /localStorage\.removeItem\('demo-guide-storage'\)/);
  assert.doesNotMatch(layout, /contextmenu|preventDefault/);
  assert.doesNotMatch(networkHome, /Innovator Profile|ประวัติและข้อมูลผู้จัดทำนวัตกรรม/);
});

test('Work 3: runtime gameplay, dashboard, tests, and card center contain no demo mode branches or data-demo-guide attributes', () => {
  const runtimeFiles = [
    'src/components/Dashboard.tsx',
    'src/components/CardCenterModal.tsx',
    'src/components/StudyCamp.tsx',
    'src/components/PreTest.tsx',
    'src/components/PostTest.tsx',
    'src/components/Game.tsx',
    'src/components/StudentHero.tsx',
    'src/components/StudentVerificationModal.tsx',
    'src/components/MissionSelectionModal.tsx',
    'src/components/dashboard/ProgressStats.tsx',
    'src/components/dashboard/SpacedRepetitionTab.tsx',
    'src/hooks/useGameEngine.ts',
    'src/utils/adaptiveEngine.ts',
  ];

  for (const file of runtimeFiles) {
    const src = readFileSync(file, 'utf8');
    assert.doesNotMatch(src, /useDemoStore|isDemoMode|is_demo_account|data-demo-guide|--demo-bottom-nav-space/, `${file} should have no demo references`);
  }
});

test('Work 3: real teaching, classroom, remedial, CEFR, O-NET TV, and VJ Lite tools remain intact', () => {
  const preservedPaths = [
    'src/app/admin/teach/page.tsx',
    'src/app/admin/onet/tv/page.tsx',
    'src/app/challenge/grammar/page.tsx',
    'src/app/challenge/grammar-bible/page.tsx',
    'src/app/challenge/worksheets/page.tsx',
    'src/app/challenge/onet/page.tsx',
    'src/app/challenge/writing/page.tsx',
    'src/app/challenge/speaking/page.tsx',
    'src/app/network/page.tsx',
    'src/app/network/teacher/dashboard/page.tsx',
  ];

  for (const path of preservedPaths) {
    assert.equal(existsSync(path), true, `${path} must remain intact`);
  }
});
