import { useState } from 'preact/hooks';
import { t as tr, U, plural, fmtDate } from '../i18n/index.js';
import { catName, entryLabel } from '../labels.js';
import { useLive, all, del, put, foodsActive } from '../db.js';
import { nutrientsFor, recipeNutrients, totals, fmt, amountLabel, parseNum } from '../calc.js';
import { Sheet, Thumb, Macro } from '../ui.jsx';
import { logCombo, MEALS, mealForNow, saveFood, toast, defaultAmount } from '../actions.js';
import { FoodEditor } from './FoodEditor.jsx';

export function Meals({ date }) {
  const data = useLive(async () => ({ combos: await all('combos'), foods: await all('foods') }), []);
  const [recipe, setRecipe] = useState(null);
  const [ready, setReady] = useState(null);
  if (!data) return <div class="empty">{tr('loading')}</div>;
  const recipes = data.foods.filter(f => f.type === 'recipe' && !f.archived);
  const readyMeals = data.foods.filter(f => f.type === 'ready' && !f.archived);
  return (
    <div>
      <h1 class="h1">{tr('meals.title')}</h1>
      <div class="card">
        <div class="row between"><h2 class="h2">{tr('meals.combos')}</h2></div>
        <p class="tiny mute">{tr('meals.combosHint')}</p>
        {data.combos.map(c => {
          const t = totals(c.items.map(i => { const f = data.foods.find(x => x.id === i.foodId); return f ? nutrientsFor(f, i.amount) : { nutr: {} }; }));
          return (
            <div class="item list" style={{ display: 'flex', gap: 10, alignItems: 'center', borderBottom: '1px solid var(--line)', padding: '10px 0' }}>
              <div class="grow"><b dir="auto">☆ {c.name}</b><div class="tiny mute">{c.items.map(i => i.name).join(' · ')}</div><div class="tiny">{fmt(t.kcal.value, 0)} {U('kcal')} · {tr('abbr.p')} {fmt(t.protein.value)} {U('g')}</div></div>
              <button class="btn" onClick={() => logCombo(c, date, c.meal || mealForNow())}>{tr('meals.log')}</button>
              <button class="iconbtn" aria-label={tr('btn.deleteName', { name: c.name })} onClick={async () => { await del('combos', c.id); toast(tr('meals.removed'), () => put('combos', c)); }}>✕</button>
            </div>);
        })}
        {!data.combos.length && <div class="empty small">{tr('meals.noCombos')}</div>}
      </div>

      <div class="card">
        <div class="row between"><h2 class="h2">{tr('meals.recipes')}</h2><button class="btn" onClick={() => setRecipe({})}>＋ {tr('meals.recipe')}</button></div>
        <p class="tiny mute">{tr('meals.recipesHint')}</p>
        {recipes.map(r => <button class="entry" onClick={() => setRecipe(r)}><Thumb photoId={r.photoFront} category="Recipe" name={r.name} /><div class="grow"><div class="n">{r.name}</div><Macro n={r.nutr} per={r.basis.unit === 'serving' ? '/ ' + tr('unit.serving1') : '/ 100 ' + U('g')} /></div></button>)}
        {!recipes.length && <div class="empty small">{tr('meals.noRecipes')}</div>}
      </div>

      <div class="card">
        <div class="row between"><h2 class="h2">{tr('meals.ready')}</h2><button class="btn" onClick={() => setReady({ type: 'ready', category: 'Ready meals' })}>＋ {tr('meals.readyOne')}</button></div>
        <p class="tiny mute">{tr('meals.readyHint')}</p>
        {readyMeals.map(r => <button class="entry" onClick={() => setReady(r)}><Thumb photoId={r.photoFront} imageUrl={r.imageUrl} name={r.name} category="Ready meals" /><div class="grow"><div class="n">{r.name}</div><div class="a">{amountLabel(r, defaultAmount(r))}</div></div></button>)}
        {!readyMeals.length && <div class="empty small">{tr('meals.noneYet')}</div>}
      </div>
      {recipe && <RecipeEditor recipe={recipe} onClose={() => setRecipe(null)} />}
      {ready && <FoodEditor food={ready} onClose={() => setReady(null)} onSaved={() => setReady(null)} />}
    </div>
  );
}

function RecipeEditor({ recipe, onClose }) {
  const foods = useLive(() => foodsActive(), []);
  const [name, setName] = useState(recipe.name || '');
  const [items, setItems] = useState(recipe.ingredients || []);
  const [yUnit, setYUnit] = useState(recipe.yieldUnit || 'serving');
  const [yQty, setYQty] = useState(recipe.yieldQty || 4);
  const [q, setQ] = useState('');
  if (!foods) return null;
  const resolved = items.map(i => { const f = foods.find(x => x.id === i.foodId); return f ? nutrientsFor(f, i.amount) : { error: 'missing' }; });
  const ok = resolved.every(r => !r.error) && items.length && yQty > 0;
  const result = ok ? recipeNutrients(resolved, yQty, yUnit) : null;
  const matches = q ? foods.filter(f => f.type !== 'recipe' && f.name.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];
  const save = async () => {
    const f = await saveFood({
      ...(recipe.id ? recipe : {}), name: name.trim(), type: 'recipe', category: 'Recipe', retailer: 'Homemade', basis: result.basis, nutr: result.nutr,
      portions: recipe.portions || [], ingredients: items, yieldQty: yQty, yieldUnit: yUnit, provenance: 'recipe', labelVerified: false
    });
    toast(tr('meals.recipeSaved', { name: f.name })); onClose();
  };
  return (
    <Sheet title={recipe.id ? tr('meals.editRecipe') : tr('meals.newRecipe')} onClose={onClose} full>
      <label class="f"><span>{tr('field.name')}</span><input class="in" value={name} onInput={e => setName(e.currentTarget.value)} placeholder={tr('meals.recipePh')} dir="auto" /></label>
      <h3 class="h2">{tr('meals.ingredients')}</h3>
      {items.map((it, i) => {
        const f = foods.find(x => x.id === it.foodId);
        return (<div class="row" style={{ borderBottom: '1px solid var(--line)', padding: '6px 0' }}>
          <div class="grow ell">{f?.name || it.name}</div>
          <input class="in" style={{ width: 90 }} inputMode="decimal" aria-label={tr('field.amount')} value={it.amount.qty} onInput={e => { const v = parseNum(e.currentTarget.value); if (v > 0) setItems(items.map((x, j) => j === i ? { ...x, amount: { ...x.amount, qty: v } } : x)); }} />
          <span class="small mute" style={{ width: 70 }}>{it.amount.unit.startsWith('portion:') ? '× ' + tr('unit.portion') : U(it.amount.unit)}</span>
          <button class="iconbtn" aria-label={tr('btn.remove')} onClick={() => setItems(items.filter((_, j) => j !== i))}>✕</button>
        </div>);
      })}
      <div class="search" style={{ marginTop: 8 }}><input class="in" placeholder={tr('meals.addIngredient')} value={q} onInput={e => setQ(e.currentTarget.value)} /></div>
      {matches.map(f => <button class="entry" onClick={() => { setItems([...items, { foodId: f.id, name: f.name, amount: f.basis.unit === 'serving' ? { qty: 1, unit: 'serving' } : { qty: 100, unit: f.basis.unit } }]); setQ(''); }}><Thumb photoId={f.photoFront} category={f.category} /><span class="grow">{f.name}</span><span>＋</span></button>)}
      <h3 class="h2" style={{ marginTop: 14 }}>{tr('meals.makes')}</h3>
      <div class="row">
        <input class="in" style={{ width: 110 }} inputMode="decimal" value={yQty} onInput={e => setYQty(parseNum(e.currentTarget.value))} aria-label={tr('meals.yield')} />
        <div class="seg grow"><button aria-pressed={yUnit === 'serving'} onClick={() => setYUnit('serving')}>{tr('unit.servingsWord')}</button><button aria-pressed={yUnit === 'g'} onClick={() => setYUnit('g')}>{tr('meals.gramsCooked')}</button></div>
      </div>
      <p class="tiny dim">{tr('meals.cookedHint')}</p>
      {result && <div class="okbox">{tr('meals.per', { per: yUnit === 'g' ? '100 ' + U('g') : tr('unit.serving1') })}: {fmt(result.nutr.kcal, 0)} {U('kcal')} · {tr('abbr.p')} {fmt(result.nutr.protein)} · {tr('abbr.c')} {fmt(result.nutr.carbs)} · {tr('abbr.f')} {fmt(result.nutr.fat)} · {tr('nut.sugar')} {result.nutr.sugar == null ? tr('unknown') : fmt(result.nutr.sugar) + ' ' + U('g')}</div>}
      <button class="btn primary block" disabled={!ok || !name.trim()} onClick={save}>{tr('meals.saveRecipe')}</button>
      {recipe.id && <p class="tiny dim">{tr('meals.recipeFuture')}</p>}
    </Sheet>
  );
}
