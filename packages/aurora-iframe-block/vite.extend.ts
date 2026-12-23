import type { UserConfig } from 'vite';

/**
 * Pre-bundles `@kitconcept/iframe-block-core` in development, so Vite serves
 * it without reloading the page when a block of this add-on mounts.
 */
export default function extendViteConfig(config: UserConfig): UserConfig {
  return {
    ...config,
    optimizeDeps: {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include ?? []),
        '@kitconcept/aurora-iframe-block > @kitconcept/iframe-block-core',
      ],
    },
  };
}
