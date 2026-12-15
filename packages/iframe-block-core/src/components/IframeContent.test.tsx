import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IframeContent from './IframeContent';

describe('IframeContent', () => {
  it('embeds the page with the title of the block', () => {
    const { container } = render(
      <IframeContent
        data={{
          src: 'https://www.example.org/',
          title: 'Example',
          height: '480',
          width: 'center',
        }}
      />,
    );
    const iframe = screen.getByTitle('Example');
    expect(iframe.getAttribute('src')).toBe('https://www.example.org/');
    expect(iframe.getAttribute('height')).toBe('480');
    const figure = container.querySelector('figure') as HTMLElement;
    expect(figure.style.maxWidth).toBe('620px');
  });

  it('shows the caption, with the credit after its label', () => {
    const { container } = render(
      <IframeContent
        creditLabel="Quelle"
        data={{
          src: 'https://www.example.org/',
          title: 'Example',
          description: 'A description',
          credit: { data: '<p>Example.org</p>' },
        }}
      />,
    );
    expect(container.querySelector('.iframe-block__title')?.textContent).toBe(
      'Example',
    );
    expect(screen.getByText('A description')).toBeTruthy();
    expect(container.querySelector('.credit')?.textContent).toBe(
      'Quelle:Example.org',
    );
  });

  it('keeps the measured aspect ratio once published', () => {
    const data = {
      src: 'https://www.example.org/',
      title: 'Example',
      height: '300',
      preserveAspectRatio: true,
      calculatedAspectRatio: 2,
    };
    const { rerender } = render(<IframeContent data={data} />);
    const iframe = screen.getByTitle('Example') as HTMLIFrameElement;
    expect(iframe.getAttribute('height')).toBe('auto');
    expect(iframe.style.aspectRatio).toBe('2');

    rerender(<IframeContent data={data} isEditMode />);
    expect(iframe.getAttribute('height')).toBe('300');
  });
});
