// breakpoints.js

const sizes = {
  xs: '320px',
  sm: '480px',
  md: '660px',
  tab: '768px',
  lg: '920px',
  xl: '1024px',
  xxl: '1200px',
};

// Generate min-width media queries
export const device = {
  xs: `(max-width: ${sizes.xs})`,
  sm: `(max-width: ${sizes.sm})`,
  md: `(max-width: ${sizes.md})`,
  tab: `(max-width: ${sizes.tab})`,
  lg: `(max-width: ${sizes.lg})`,
  xl: `(max-width: ${sizes.xl})`,
  xxl: `(max-width: ${sizes.xxl})`,
};
