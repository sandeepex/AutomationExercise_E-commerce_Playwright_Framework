import { test as base, expect, APIRequestContext } from '@playwright/test';
import { EnvironmentConfig } from '../config/EnvironmentConfig';
import { FrameworkLogger } from '../logger/Logger';
import { PageObjectFactory, PageObjects } from '../factory/PageObjectFactory';
import { APIClient } from '../api/clients/APIClient';
import { AuthService } from '../api/services/AuthService';
import { ProductService } from '../api/services/ProductService';
import { CartService } from '../api/services/CartService';
import { OrderService } from '../api/services/OrderService';
import { ScreenshotUtils } from '../utils/ScreenshotUtils';

type Fixtures = {
  environment: EnvironmentConfig;
  logger: FrameworkLogger;
  pages: PageObjects;
  apiRequest: APIRequestContext;
  apiClient: APIClient;
  authService: AuthService;
  productService: ProductService;
  cartService: CartService;
  orderService: OrderService;
};

export const test = base.extend<Fixtures>({
  environment: async ({}, use) => { await use(new EnvironmentConfig()); },
  logger: async ({}, use) => {
    const logger = new FrameworkLogger();
    await use(logger);
    logger.close();
  },
  pages: async ({ page, logger }, use) => { await use(PageObjectFactory.create(page, logger)); },
  apiRequest: async ({ playwright, environment }, use) => {
    const context = await playwright.request.newContext({ baseURL: environment.values.apiBaseUrl, extraHTTPHeaders: { accept: 'application/json' } });
    await use(context);
    await context.dispose();
  },
  apiClient: async ({ apiRequest, logger, environment }, use) => { await use(new APIClient(apiRequest, logger, environment.values.apiBaseUrl)); },
  authService: async ({ apiClient }, use) => { await use(new AuthService(apiClient)); },
  productService: async ({ apiClient }, use) => { await use(new ProductService(apiClient)); },
  cartService: async ({}, use) => { await use(new CartService()); },
  orderService: async ({}, use) => { await use(new OrderService()); },
});

test.beforeEach(async ({ page, logger, environment }, testInfo) => {
  logger.info(`Test Started: ${testInfo.title}`);
  logger.info(`Browser initialization: ${environment.values.browser}, headless=${environment.values.headless}`);
  const normalizedFile = testInfo.file.replace(/\\\\/g, '/');
  if (normalizedFile.includes('/tests/api/') || normalizedFile.includes('tests/api/')) {
    logger.info('API test: browser navigation skipped');
    return;
  }
  await page.goto(environment.values.baseUrl);
  logger.info(`Navigated to application: ${page.url()}`);
});

test.afterEach(async ({ page, logger }, testInfo) => {
  const normalizedFile = testInfo.file.replace(/\\\\/g, '/');
  if (normalizedFile.includes('/tests/api/') || normalizedFile.includes('tests/api/')) {
    if (testInfo.status !== 'passed') logger.error(`Test Failed: ${testInfo.title}`);
    else logger.info(`Test Passed: ${testInfo.title}`);
    return;
  }
  if (testInfo.status !== 'passed') {
    const screenshotPath = await ScreenshotUtils.capture(page, 'failed', testInfo.title);
    await testInfo.attach('failure-screenshot', { path: screenshotPath, contentType: 'image/png' });
    logger.error(`Test Failed: ${testInfo.title}; URL=${page.url()}; screenshot=${screenshotPath}`);
  } else {
    const screenshotPath = await ScreenshotUtils.capture(page, 'passed', testInfo.title);
    await testInfo.attach('passed-screenshot', { path: screenshotPath, contentType: 'image/png' });
    logger.info(`Test Passed: ${testInfo.title}`);
  }
});

export { expect };
