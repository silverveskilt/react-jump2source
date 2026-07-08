type PredefinedIDE = 'cursor' | 'vscode';
type Trigger = 'meta' | 'shift';

interface J2SConfig {
  enabled?: boolean;
  /**
   * Resolver function to generate the IDE URL. 'vscode' and 'cursor' are supported shorthands.
   * @param filePath The absolute file path
   * @returns The IDE URL to open
   */
  resolver: ((filePath: string) => string) | PredefinedIDE;
  /**
   * Key combination (in addition to click) required to trigger navigation.
   * 'meta' is cmd on macOS / ctrl on Windows-Linux. Defaults to 'meta'.
   */
  trigger?: Trigger;
}

const triggerKeyMatchers: Record<Trigger, (e: MouseEvent) => boolean> = {
  meta: (e) => e.metaKey,
  shift: (e) => e.shiftKey
};

const predefinedResolvers: Record<PredefinedIDE, (filePath: string) => string> = {
  cursor: (filePath: string) => `cursor://file//${filePath}`,
  vscode: (filePath: string) => `vscode://file/${filePath}`
};

/**
 * Initialises browser-to-IDE navigation. Requires the react-jump2source Babel plugin,
 * which embeds absolute source paths into data-source attributes at build time.
 * @param config Configuration object
 * @param config.enabled Whether the feature is enabled (defaults to true)
 * @param config.resolver Resolver function to generate the IDE URL. 'vscode' and 'cursor' are supported shorthands.
 * @param config.trigger Key combination (with click) required to trigger navigation. Defaults to 'meta'.
 */
export function initJ2S(config: J2SConfig) {
  const {
    resolver,
    enabled = true,
    trigger = 'meta',
  } = config;

  const isTriggered = triggerKeyMatchers[trigger];

  const getResolver = (): (filePath: string) => string => {
    if (typeof resolver === 'function') {
      return resolver;
    }
    return predefinedResolvers[resolver];
  };

  if (!enabled || !resolver) return;

  const handleClick = (e: MouseEvent) => {
    if (isTriggered(e)) {
      e.preventDefault();
      const el = (e.target as HTMLElement).closest('[data-source]');
      if (el) {
        const filePath = el.getAttribute('data-source');
        if (filePath) {
          window.location.href = getResolver()(filePath);
        }
      }
    }
  };

  document.addEventListener('click', handleClick);
  return () => document.removeEventListener('click', handleClick);
}

