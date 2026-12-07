import { test, expect } from '@playwright/test';

test('tela inicial carrega sem erros e cascata Tailwind/app.css funciona', async ({ page }) => {
  const erros = [];
  page.on('pageerror', e => erros.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });

  await page.goto('/');
  await expect(page.locator('#app-root')).not.toBeEmpty();
  await expect(page.locator('#hud-xp')).toHaveText('0 XP');
  await expect(page.locator('#nav-lab-count')).toHaveText('0/32');

  // Verifica que utilitarios Tailwind vencem .btn-tactile (camada @layer components)
  await page.locator('#btn-open-reset').click();
  const paddingTop = await page.locator('#btn-cancel-reset').evaluate(el => getComputedStyle(el).paddingTop);
  expect(paddingTop).toBe('10px'); // py-2.5 = 0.625rem = 10px (nao 12px de .btn-tactile)
  await page.locator('#btn-cancel-reset').click();

  expect(erros).toEqual([]);
});

test('as 32 aulas e os 32 laboratórios abrem sem erros', async ({ page }) => {
  test.setTimeout(60000);
  const erros = [];
  page.on('pageerror', e => erros.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });

  await page.goto('/');
  await page.locator('[data-start-lesson="0"]').first().click();
  for (let i = 0; i < 32; i++) {
    await page.locator(`#desktop-sidebar [data-jump-lesson="${i}"]`).click();
    await expect(page.locator('#activity-box')).toBeVisible();
  }

  await page.locator('[data-view="lab"]').first().click();
  for (let i = 0; i < 32; i++) {
    await page.locator(`#desktop-sidebar [data-jump-lesson="${i}"]`).click();
    await expect(page.locator('#mg-root')).toBeVisible();
  }

  expect(erros).toEqual([]);
});

test('fluxo completo: aula 01, prática aplicada, minigame, HUD/sidebar, portão DNA e reset', async ({ page }) => {
  const erros = [];
  page.on('pageerror', e => erros.push(String(e)));

  await page.goto('/');
  await page.locator('[data-start-lesson="0"]').first().click();

  // Tooltip estilo Wikipedia
  await page.locator('.wiki-term').first().click();
  await expect(page.locator('#wiki-tooltip-popover')).toHaveClass(/is-visible/);
  await page.locator('[data-close-wiki]').click();

  // Pratica aplicada (V29_PRACTICE) destaca .selected e confere resposta
  const fungoBtn = page.locator('[data-skill-opt="Fungo"]');
  await fungoBtn.click();
  await expect(fungoBtn).toHaveClass(/selected/);
  await page.locator('#btn-skill-check').click();
  await expect(page.locator('#skill-feedback')).toContainText('Correto');

  // Navega para o Laboratorio 01 e conclui a missao de figura interativa
  await page.locator('[data-start-lab="0"]').first().click();
  await page.locator('[data-mg-start="practice"]').click();

  const questionMap = [
    ['maior parte do DNA', 'nucleus'],
    ['delimita a célula', 'membrane'],
    ['produção de ATP', 'mito'],
    ['modifica, organiza e encaminha', 'golgi'],
    ['reúne o citosol', 'cytoplasm']
  ];
  for (let step = 0; step < 5; step++) {
    const qText = await page.locator('.mg-question').textContent();
    const match = questionMap.find(([needle]) => qText.includes(needle));
    expect(match).toBeTruthy();
    const target = page.locator(`[data-mg-pick="${match[1]}"]`).first();
    if (match[1] === 'cytoplasm' || match[1] === 'membrane') {
      await target.focus();
      await page.keyboard.press('Enter');
    } else {
      await target.click();
    }
    await page.locator('#btn-mg-next').click();
  }

  await expect(page.locator('#mg-root')).toContainText('Missão concluída!');
  await expect(page.locator('#hud-xp')).toHaveText('100 XP');
  await expect(page.locator('#nav-lab-count')).toHaveText('1/32');
  await expect(page.locator('#desktop-sidebar')).toContainText('1 de 32 missões concluídas');
  await expect(page.locator('#lab-status-pill')).toContainText('✓ Missão já concluída');

  // Portao da Aula 11 (dna-structure) feito em Estudar libera o Laboratorio
  await page.locator('#desktop-sidebar [data-jump-lesson="10"]').click();
  await page.locator('[data-view="study"]').first().click();
  await page.locator('#dna-answer-input').fill('TACGGT');
  await page.locator('[data-start-lab="10"]').first().click();
  await expect(page.locator('[data-mg-start="practice"]')).toBeVisible();

  // Tema escuro automatico no lab + alternancia manual, modal de medalhas e zerar progresso
  await expect(page.locator('body')).toHaveClass(/dark-lab/);
  await page.locator('#btn-toggle-theme').click();
  await expect(page.locator('body')).not.toHaveClass(/dark-lab/);
  await page.locator('#btn-toggle-theme').click();
  await expect(page.locator('body')).toHaveClass(/dark-lab/);
  await page.locator('#btn-open-awards').click();
  await expect(page.locator('#modal-awards-body')).toContainText('Primeira Descoberta');
  await page.locator('#btn-close-awards').click();

  await page.locator('#btn-open-reset').click();
  await page.locator('#btn-confirm-reset').click();
  await expect(page.locator('#hud-xp')).toHaveText('0 XP');
  await expect(page.locator('#nav-lab-count')).toHaveText('0/32');
  expect(erros).toEqual([]);
});
