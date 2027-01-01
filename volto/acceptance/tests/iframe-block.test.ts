import { addCommonBlock, editDocument, save } from './blocks';
import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

const SRC = 'https://plone.org/';

test.describe('iFrame Block', () => {
  test.beforeEach(async ({ page, request }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
    });
    await login(page);
  });

  test('As editor I can add an iFrame block', async ({ page }) => {
    await editDocument(page, '/document');
    await addCommonBlock(page, 'iframe');

    const input = page.getByPlaceholder('Type a Iframe URL');
    await input.fill(SRC);
    await input.press('Enter');
    await expect(page.locator('.block.iframe iframe')).toHaveAttribute(
      'src',
      SRC,
    );

    await page
      .locator('#sidebar-properties #field-title')
      .fill('The Plone website');
    await save(page);

    const frame = page.locator('.block.iframe iframe');
    await expect(frame).toHaveAttribute('src', SRC);
    await expect(frame).toHaveAttribute('title', 'The Plone website');
    await expect(page.locator('.block.iframe figcaption .title')).toHaveText(
      'The Plone website',
    );
  });

  test('The width of the block sets the width of the frame', async ({
    page,
    request,
  }) => {
    await createContent(request, {
      contentType: 'Document',
      contentId: 'center',
      contentTitle: 'Center',
      bodyModifier: (body) => ({
        ...body,
        blocks: {
          title: { '@type': 'title' },
          iframe: {
            '@type': 'iframe',
            src: SRC,
            title: 'Plone',
            width: 'center',
            height: '300',
          },
        },
        blocks_layout: { items: ['title', 'iframe'] },
      }),
    });

    await page.goto('/center');
    await expect(page.locator('.block.iframe figure')).toHaveCSS(
      'max-width',
      '620px',
    );
    await expect(page.locator('.block.iframe iframe')).toHaveAttribute(
      'height',
      '300',
    );
  });
});
