import { buildLegacyTheme } from "sanity";

/**
 * Reusable Client-Friendly Light Theme for Sanity Studio.
 * To reuse on another Upwork project, swap the 4 brand colors below.
 */
const brandColors = {
  surface: "#FAF7F2", // Warm linen background
  ink: "#231B16", // Primary text
  muted: "#75685C", // Secondary labels & borders
  primary: "#234232", // Brand primary (Forest Sage)
  accent: "#B87D3B", // Focus / highlight (Golden Crust)
  success: "#2D6A4F",
  warning: "#C97A1B",
  danger: "#B43E2F",
};

export const studioTheme = buildLegacyTheme({
  "--black": brandColors.ink,
  "--white": brandColors.surface,

  "--gray": brandColors.muted,
  "--gray-base": brandColors.muted,

  "--component-bg": "#FFFFFF",
  "--component-text-color": brandColors.ink,

  "--brand-primary": brandColors.primary,

  "--default-button-color": brandColors.muted,
  "--default-button-primary-color": brandColors.primary,
  "--default-button-success-color": brandColors.success,
  "--default-button-warning-color": brandColors.warning,
  "--default-button-danger-color": brandColors.danger,

  "--state-info-color": brandColors.primary,
  "--state-success-color": brandColors.success,
  "--state-warning-color": brandColors.warning,
  "--state-danger-color": brandColors.danger,

  "--main-navigation-color": "#FFFFFF",
  "--main-navigation-color--inverted": brandColors.ink,

  "--focus-color": brandColors.accent,
});
