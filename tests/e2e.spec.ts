import { expect, test } from '@playwright/test';

const TOP8 = ['极连云', '光年梯', '快狸', '大佬云', '速界', '瞬云', '环球梯', '神行加速'];

test.describe('NEXUS GUIDE V4.1 全链路验收测试', () => {
  test('首页核心结构、前八顺序、展台切换与无横向溢出', async ({ page }, testInfo) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/机场推荐.*梯子推荐.*2026.*57家/);
    const canonicalHref = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonicalHref).toBe('https://daoyiblog.com/');

    const htmlLang = await page.locator('html').getAttribute('lang');
    expect(htmlLang).toBe('zh-CN');

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    // 验证页面没有水平溢出现象（兼容 1440px 与 320px）
    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });
    expect(overflow).toBeFalsy();

    // 验证固定前八席位顺序严格一致
    const top8Headings = await page.locator('.nx-top8-grid .nx-card-name a').allTextContents();
    expect(top8Headings).toEqual(TOP8);

    // 截取首屏展厅（Hero）完整布局
    const heroShot = testInfo.project.name === 'mobile-320' ? 'home-hero-mobile-320.png' : 'home-hero-desktop-1440.png';
    await page.screenshot({ path: `docs/qa/screenshots/${heroShot}`, fullPage: false });

    // 前三品牌展台切换交互及官网注册超链接可见
    const podiumTabs = page.locator('.nx-podium-tab');
    await expect(podiumTabs).toHaveCount(3);
    await podiumTabs.nth(1).click();
    await expect(page.locator('.nx-podium-stage h3')).toHaveText('光年梯');
    const podiumRegLink = page.locator('.nx-podium-actions a:has-text("前往官网注册")');
    await expect(podiumRegLink).toBeVisible();
    await expect(podiumRegLink).toHaveAttribute('rel', 'sponsored nofollow noopener');

    // 线路原理交互图切换
    await page.getByRole('tab', { name: /IPLC \/ IEPL 专线/ }).click();
    await expect(page.locator('.nx-diagram-summary')).toContainText('点对点内网专线');

    // 保存首页截图用于视觉验收
    const shotName = testInfo.project.name === 'mobile-320' ? 'home-mobile-320.png' : 'home-desktop-1440.png';
    await page.screenshot({ path: `docs/qa/screenshots/${shotName}`, fullPage: false });
  });

  test('机械滑轨导航与 Esc 关闭 / 移动端抽屉交互', async ({ page }, testInfo) => {
    await page.goto('/');
    if (testInfo.project.name === 'desktop-chromium') {
      const firstGroupBtn = page.locator('.nx-nav-trigger').first();
      await firstGroupBtn.click();
      await expect(page.locator('#nav-panel-discover')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#nav-panel-discover')).toBeHidden();
    } else {
      const mobileBtn = page.locator('.nx-mobile-trigger');
      await mobileBtn.click();
      const drawer = page.locator('#mobile-nav-drawer');
      await expect(drawer).toBeVisible();
      await page.locator('.nx-drawer-close').click();
      await expect(drawer).toBeHidden();
    }
  });

  test('硬性条件排除式选购器与对比抽屉交互', async ({ page }) => {
    await page.goto('/');

    // 1. 测试硬性预算过滤 + 通用客户端支持过滤（排除仅专用客户端限制品牌）
    await page.locator('#sel-budget').selectOption('15');
    await page.locator('label:has-text("仅保留支持通用第三方客户端") input').check();
    const excludedText = await page.locator('.nx-excluded-details').textContent();
    expect(excludedText).toContain('光年梯');

    // 2. 测试对比抽屉加入与上限管理
    await page.locator('.nx-top8-grid .nx-compare-btn').nth(0).click();
    await page.locator('.nx-top8-grid .nx-compare-btn').nth(1).click();
    await expect(page.locator('.nx-compare-count')).toHaveText('2/4');

    await page.locator('.nx-compare-pill').click();
    const drawer = page.locator('.nx-compare-dialog');
    await expect(drawer).toBeVisible();
    await expect(drawer).toContainText('极连云');
    await expect(drawer).toContainText('光年梯');
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
  });

  test('极连云主档案、实体边界澄清与官网注册超链接验证', async ({ page }) => {
    await page.goto('/service/jilianyun/');
    await expect(page.locator('h1')).toHaveText('极连云');
    await expect(page.locator('.nx-jly-clarity')).toContainText('极连云机场');
    await expect(page.locator('.nx-jly-clarity')).toContainText('极连云加速VPN');
    await expect(page.locator('.nx-jly-clarity')).toContainText('极连云加速器');
    await expect(page.locator('.nx-jly-clarity')).toContainText('极连云IP');

    // 优惠码原样保留且官网注册按键为真实可点击超链接
    await expect(page.locator('.nx-coupon-code')).toHaveText('JLY888');
    const regLink = page.locator('a[href="https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW"]').first();
    await expect(regLink).toBeVisible();
    await expect(regLink).toHaveAttribute('rel', 'sponsored nofollow noopener');
    await expect(regLink).toHaveAttribute('target', '_blank');
    expect(await page.locator('button:has-text("购买入口已锁定")').count()).toBe(0);
  });

  test('神行加速3档套餐完整性与排行榜表头清爽度验证', async ({ page }) => {
    await page.goto('/service/shenxingjiasu/');
    const tableText = await page.locator('table tbody').textContent();
    expect(tableText).toContain('年付特惠版');
    expect(tableText).toContain('性价比包');
    expect(tableText).toContain('基础包');
    expect(tableText).toContain('¥24.88/月');

    await page.goto('/top/');
    const topHeaders = (await page.locator('table thead').allTextContents()).join(' ');
    expect(topHeaders).not.toContain('未核验');
    expect(topHeaders).not.toContain('冲突提示');
    expect(topHeaders).not.toContain('核验状态');
    expect(topHeaders).not.toContain('席位性质');
    expect(topHeaders).toContain('线路特色 / 简介');
    expect(topHeaders).toContain('官网注册');
    await expect(page.locator('table a.nx-mini-reg').first()).toHaveAttribute('rel', 'sponsored nofollow noopener');
  });

  test('风险品牌物理隔离（奈云、隐云）与排行榜客观独立性', async ({ page }) => {
    await page.goto('/top/');
    const tableBodiesText = (await page.locator('table tbody').allTextContents()).join(' ');
    expect(tableBodiesText).not.toContain('奈云');
    expect(tableBodiesText).not.toContain('隐云');

    await page.goto('/service/naiyun/');
    await expect(page.locator('.nx-risk-alert')).toBeVisible();
    await expect(page.locator('.nx-risk-alert')).toContainText('禁止购买');
    expect(await page.locator('a:has-text("官网注册")').count()).toBe(0);
  });

  test('全站搜索与 404 状态测试', async ({ page }) => {
    await page.goto('/search/');
    await page.locator('#site-search-input').fill('JLY888');
    await expect(page.locator('.nx-results-list')).toContainText('极连云');

    const res404 = await page.goto('/non-existent-route-check/');
    expect(res404?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('未找到');
  });

  test('减弱动效偏好（prefers-reduced-motion）兼容检查', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    const animDur = await page.locator('.nx-reveal-line').first().evaluate((el) => {
      return getComputedStyle(el).animationDuration;
    });
    expect(parseFloat(animDur)).toBeLessThanOrEqual(0.01);
  });

  test('深度长文5000字级展示、章节目录与正文内链验证', async ({ page }) => {
    await page.goto('/articles/airport-exclusion-framework/');
    await expect(page.locator('.nx-badge-row')).toContainText(/约 5,\d{3} 字/);
    await expect(page.locator('.nx-toc-list li')).toHaveCount(7);
    const inlineLinksCount = await page.locator('.nx-article-body a.nx-inline-link').count();
    expect(inlineLinksCount).toBeGreaterThanOrEqual(10);
    const relatedCardsCount = await page.locator('.nx-related-card').count();
    expect(relatedCardsCount).toBeGreaterThanOrEqual(8);

    // 验证用户反馈的解答指南与线路/客户端页面均已具备深度长文与正文内链
    await page.goto('/answers/client-setup/');
    await expect(page.locator('.nx-meta-pills')).toContainText(/约 5,\d{3} 字/);
    await expect(page.locator('.nx-toc-list li')).toHaveCount(8);
    expect(await page.locator('.nx-article-body a.nx-inline-link').count()).toBeGreaterThanOrEqual(10);
    expect(await page.locator('.nx-guide-blocks').textContent()).not.toContain('`192.168.0.0/16`');

    await page.goto('/network/iplc-iepl/');
    await expect(page.locator('.nx-meta-pills')).toContainText(/约 [56],\d{3} 字/);
    await expect(page.locator('.nx-toc-list li')).toHaveCount(8);
  });
});
