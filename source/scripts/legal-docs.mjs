// Writes PRIVACY.md and DISCLAIMER.md in the repository root from src/legal.js (same text as inside the app).
import { writeFileSync } from 'node:fs';
import { toMarkdown, LEGAL_UPDATED } from '../src/legal.js';
const head = (t, extra = '') => `# ${t}\n\n_Alarashi Journey (formerly NutriQuest) · last updated ${LEGAL_UPDATED}. Generated from \`source/src/legal.js\`; the same text is shown in the app under Settings → Legal & Privacy.${extra}_\n\n`;
writeFileSync('../PRIVACY.md', head('Datenschutzerklärung · Privacy notice · بيان الخصوصية', ' The German version is the primary one.') + toMarkdown('privacy'));
writeFileSync('../DISCLAIMER.md', head('Bildungshinweise · Educational disclaimer · إيضاح بشأن المحتوى التثقيفي') + toMarkdown('disclaimer') + '\n\n---\n\n' + toMarkdown('about'));
console.log('legal docs written');
