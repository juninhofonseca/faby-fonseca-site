import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const stylesDir = 'src/styles';
const tokens = readFileSync(path.join(stylesDir, 'tokens.css'), 'utf8');
const globalCss = readFileSync(path.join(stylesDir, 'global.css'), 'utf8');

function color(name) {
  const match = tokens.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  assert.ok(match, `Token --color-${name} não encontrado.`);
  return match[1];
}

function luminance(hex) {
  const channels = hex
    .replace('#', '')
    .match(/.{2}/g)
    .map((value) => Number.parseInt(value, 16) / 255)
    .map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

test('mantém a paleta neutra aprovada', () => {
  assert.equal(color('bg').toLowerCase(), '#fdfaf6');
  assert.equal(color('surface').toLowerCase(), '#f5f0e8');
  assert.equal(color('text').toLowerCase(), '#333333');
  assert.equal(color('muted').toLowerCase(), '#5f5f5f');
  assert.equal(color('mark').toLowerCase(), '#d97941');
  assert.equal(color('border').toLowerCase(), '#e3ded6');
});

test('atinge contraste AA nos pares usados', () => {
  const pairs = [
    ['text', 'bg', 4.5],
    ['muted', 'bg', 4.5],
    ['muted', 'surface', 4.5],
    ['bg', 'text', 4.5],
    ['text', 'border', 4.5],
  ];

  for (const [foreground, background, minimum] of pairs) {
    const ratio = contrast(color(foreground), color(background));
    assert.ok(
      ratio >= minimum,
      `${foreground} sobre ${background}: ${ratio.toFixed(2)}:1 (mínimo ${minimum}:1).`,
    );
  }
});

test('mantém o laranja como decorativo, nunca como texto', () => {
  assert.ok(contrast(color('mark'), color('bg')) < 3);
  assert.doesNotMatch(globalCss, /(?:^|\s)color:\s*var\(--color-mark\)/im);
  assert.doesNotMatch(globalCss, /(?:^|\s)color:\s*#d97941/im);
});

test('não usa a serifada editorial anterior', () => {
  assert.doesNotMatch(globalCss, /Cormorant/i);
  assert.doesNotMatch(tokens, /Cormorant/i);
});

test('não contém nenhuma das cores roxas do tema padrão', () => {
  const purples = [
    '#7c3aed',
    '#8b5cf6',
    '#a855f7',
    '#6d28d9',
    '#5b21b6',
    '#4c1d95',
    '#9333ea',
    '#c084fc',
  ];

  const css = readdirSync(stylesDir)
    .filter((file) => file.endsWith('.css'))
    .map((file) => readFileSync(path.join(stylesDir, file), 'utf8'))
    .join('\n')
    .toLowerCase();

  for (const purple of purples) {
    assert.equal(css.includes(purple), false, `Cor roxa encontrada: ${purple}.`);
  }
});

test('define a grade 2/4/6 e o gap mínimo', () => {
  assert.match(globalCss, /columns:\s*2/);
  assert.match(globalCss, /columns:\s*4/);
  assert.match(globalCss, /columns:\s*6/);
  assert.match(tokens, /--grid-gap:\s*4px/);
});
