// One consistent line-icon set (24 px grid, 1.8 stroke, currentColor) — replaces text glyphs that render differently per phone.
const S = ({ children, flip }) => (
  <svg class={'ico' + (flip ? ' flip' : '')} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{children}</svg>
);
export const ICONS = {
  // a plate seen from above: today's meals
  today: () => <S><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /></S>,
  // a jar: my food library
  foods: () => <S><path d="M7 7.5h10v10.5a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18Z" /><path d="M6.5 4h11v3.5h-11z" /><path d="M10 12h4" /></S>,
  // a bowl with steam: meals and recipes
  meals: () => <S><path d="M4 12h16a8 8 0 0 1-16 0Z" /><path d="M9 8c0-1.5 1.2-1.5 1.2-3M13.5 8c0-1.5 1.2-1.5 1.2-3" /><path d="M8 20h8" /></S>,
  // a path that rises: the journey (mirrored in Arabic)
  journey: () => <S flip><path d="M3.5 17.5 9 12l3.5 3.5L20.5 7.5" /><path d="M15 7.5h5.5V13" /></S>,
  // a medal: achievements
  rewards: () => <S><circle cx="12" cy="14.5" r="5.5" /><path d="M9 9.6 6.5 3.5h4l1.5 3.4 1.5-3.4h4L15 9.6" /><path d="m12 12.3.8 1.6 1.7.2-1.3 1.2.4 1.7-1.6-.9-1.6.9.4-1.7-1.3-1.2 1.7-.2Z" stroke-width="1.2" /></S>,
  // compare: balance scales
  compare: () => <S><path d="M12 4v16M7 20h10M5 7h14" /><path d="m5 7-3 6a3 3 0 0 0 6 0Z" /><path d="m19 7-3 6a3 3 0 0 0 6 0Z" /></S>,
  // settings: a simple gear
  settings: () => <S><circle cx="12" cy="12" r="3.2" /><path d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3 5.5 5.5" /><circle cx="12" cy="12" r="6.6" /></S>,
  // an open book: the Academy
  academy: () => <S><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" /><path d="M12 6.5v13" /></S>
};
