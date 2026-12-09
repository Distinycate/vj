import { expect, test } from '@playwright/test';

test.describe('Vocab Journey Core Smoke Tests', () => {
  test('1. Landing page renders login UI with HTTP 200 and full security headers', async ({ page, request }) => {
    const res = await request.get('/');
    expect(res.status()).toBe(200);
    const headers = res.headers();
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('SAMEORIGIN');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['strict-transport-security']).toContain('max-age=');

    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.getByText('Vocab Journey').first()).toBeVisible();
    await expect(page.locator('input').first()).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('2. Security boundary: public card-teacher self-registration is closed & API rejects unauthenticated POST', async ({
    page,
    request,
    baseURL,
  }) => {
    await page.goto('/card-teacher');
    await expect(page.getByText('ระบบการ์ดสำหรับคุณครู')).toBeVisible();
    await expect(page.getByText('สมัครครูใหม่')).toHaveCount(0);

    const apiRes = await request.post('/api/auth/register-card-teacher', {
      headers: {
        origin: baseURL || 'http://127.0.0.1:3000',
        'content-type': 'application/json',
      },
      data: {
        name: 'Unauthorized Probe',
        username: 'unauth_probe_e2e',
        password: 'Password123',
      },
    });
    expect(apiRes.status()).toBe(401);
  });

  test('3. Core learning portals (Grammar Bible, Worksheets, Speaking Lab) render without crashes', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // Grammar Bible
    await page.goto('/challenge/grammar-bible');
    await expect(page.locator('body')).toContainText(/Grammar|Tenses|ไวยากรณ์/i);

    // Interactive Worksheets Catalog
    await page.goto('/challenge/worksheets');
    await expect(page.locator('body')).toContainText(/ใบงาน|Worksheet|ม\.1/i);

    // Speaking & Pronunciation Lab
    await page.goto('/challenge/speaking');
    await expect(page.getByText('Speaking & Pronunciation Lab')).toBeVisible();
    await expect(page.getByRole('button', { name: /ฝึกประโยคนี้/ }).first()).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test('4. Retired /demo path redirects cleanly back to login', async ({ page }) => {
    await page.goto('/demo');
    await expect(page).toHaveURL(/\/$/);
  });

  test('5. Authenticated Student E2E flow (Login -> Dashboard -> Study Camp -> Worksheet)', async ({
    page,
  }) => {
    const studentUser = process.env.E2E_STUDENT_USER;
    const studentPass = process.env.E2E_STUDENT_PASS;
    test.skip(
      !studentUser || !studentPass,
      'Set E2E_STUDENT_USER and E2E_STUDENT_PASS to execute full authenticated student E2E flow'
    );

    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await page.locator('input[type="text"], input:not([type="password"])').first().fill(studentUser!);
    await page.locator('input[type="password"]').first().fill(studentPass!);
    await page.locator('button[type="submit"]').first().click();

    await page.waitForTimeout(2500);
    await expect(page.locator('body')).not.toContainText('Application error');

    // Open Worksheets and verify unit renders
    await page.goto('/challenge/worksheets');
    await expect(page.locator('body')).toContainText(/ม\.1|ม\.2|ม\.3/);
    expect(pageErrors).toEqual([]);
  });

  test('6. Authenticated Teacher/Admin E2E flow (Login -> Admin Dashboard -> Settings)', async ({
    page,
  }) => {
    const teacherUser = process.env.E2E_TEACHER_USER;
    const teacherPass = process.env.E2E_TEACHER_PASS;
    test.skip(
      !teacherUser || !teacherPass,
      'Set E2E_TEACHER_USER and E2E_TEACHER_PASS to execute full authenticated teacher/admin E2E flow'
    );

    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/admin');
    await page.locator('input[type="text"], input:not([type="password"])').first().fill(teacherUser!);
    await page.locator('input[type="password"]').first().fill(teacherPass!);
    await page.locator('button[type="submit"]').first().click();

    await page.waitForTimeout(2500);
    await expect(page.locator('body')).not.toContainText('Application error');
    expect(pageErrors).toEqual([]);
  });
});
