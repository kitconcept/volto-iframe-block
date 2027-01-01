import {
  editDocument,
  insertBlock,
  ploneBlock,
  save,
  withBlocks,
} from './blocks';
import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

const SRC = 'https://www.example.org/embed';

test.describe('iFrame Block', () => {
  test.beforeEach(async ({ page }) => {
    // Serves the embedded page, so the tests do not depend on the network.
    await page
      .context()
      .route(`${SRC}*`, (route) =>
        route.fulfill({
          contentType: 'text/html',
          body: '<p>Embedded page</p>',
        }),
      );
  });

  test('shows the iFrame block of Volto content', async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
      transition: 'publish',
      bodyModifier: withBlocks([
        ploneBlock('iframe', {
          src: SRC,
          title: 'Example',
          description: 'A description',
          credit: { data: '<p>Example.org</p>' },
          width: 'center',
          height: '300',
        }),
      ]),
    });

    await page.goto('/document');
    const block = page.locator('.block-iframe');
    const frame = block.locator('iframe');
    await expect(frame).toHaveAttribute('title', 'Example');
    await expect(frame).toHaveAttribute('height', '300');
    await expect(
      block.frameLocator('iframe').getByText('Embedded page'),
    ).toBeVisible();
    await expect(block.locator('figure')).toHaveCSS('max-width', '620px');
    await expect(block.locator('.iframe-block__credit')).toContainText(
      'Example.org',
    );
  });

  test('As editor I can add an iFrame block', async ({ page, request }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
    });
    await login(page);

    await editDocument(page, '/document');
    await insertBlock(page, 'iframe', 'iFrame');

    const input = page.getByLabel('URL of the page to embed');
    await input.fill(SRC);
    await input.press('Enter');
    await expect(page.locator('.block-iframe iframe')).toHaveAttribute(
      'src',
      SRC,
    );

    await save(page);
    await expect(page.locator('.block-iframe iframe')).toHaveAttribute(
      'src',
      SRC,
    );
  });
});
