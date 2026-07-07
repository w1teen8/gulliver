import type { ColorTokens, MallConfig } from "@/types/mall";

function tokensToCSS(tokens: ColorTokens) {
  return `
    --background: ${tokens.background};
    --foreground: ${tokens.foreground};
    --surface: ${tokens.surface};
    --surface-muted: ${tokens.surfaceMuted};
    --card: ${tokens.card};
    --card-foreground: ${tokens.cardForeground};
    --popover: ${tokens.popover};
    --popover-foreground: ${tokens.popoverForeground};
    --primary: ${tokens.primary};
    --primary-foreground: ${tokens.primaryForeground};
    --secondary: ${tokens.secondary};
    --secondary-foreground: ${tokens.secondaryForeground};
    --accent: ${tokens.accent};
    --accent-foreground: ${tokens.accentForeground};
    --muted: ${tokens.muted};
    --muted-foreground: ${tokens.mutedForeground};
    --destructive: ${tokens.destructive};
    --destructive-foreground: ${tokens.destructiveForeground};
    --success: ${tokens.success};
    --success-foreground: ${tokens.successForeground};
    --border: ${tokens.border};
    --input: ${tokens.input};
    --ring: ${tokens.ring};
    --shadow-color: ${tokens.shadowColor};
  `;
}

/**
 * Renders the active MallConfig into a <style> payload. Every color a
 * component uses resolves to one of these custom properties, so re-skinning
 * the app is a matter of swapping the MallConfig object passed in here.
 */
export function generateThemeCSS(config: MallConfig) {
  return `
    :root {
      --radius: ${config.brand.radius};
      ${tokensToCSS(config.colors.light)}
    }
    .dark {
      ${tokensToCSS(config.colors.dark)}
    }
  `;
}
