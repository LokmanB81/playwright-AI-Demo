import { expect, test } from '@playwright/test';

test('adds a todo to the list', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('alışveriş yap');
  await newTodo.press('Enter');

  await expect(page.getByText('alışveriş yap', { exact: true })).toBeVisible();
});

test('marks all todos as complete', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('malzemeleri götür');
  await newTodo.press('Enter');
  await newTodo.fill('malzemeleri teslim et');
  await newTodo.press('Enter');

  await page.getByRole('checkbox', { name: '❯Mark all as complete' }).check();

  await expect(
    page.getByRole('listitem').filter({ hasText: 'malzemeleri götür' }).getByRole('checkbox'),
  ).toBeChecked();
  await expect(
    page.getByRole('listitem').filter({ hasText: 'malzemeleri teslim et' }).getByRole('checkbox'),
  ).toBeChecked();
});

test('clears completed todos and keeps active todos', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('Faturayı Öde');
  await newTodo.press('Enter');
  await newTodo.fill('malzemeleri götür');
  await newTodo.press('Enter');

  await page
    .getByRole('listitem')
    .filter({ hasText: 'Faturayı Öde' })
    .getByRole('checkbox')
    .check();
  await page.getByRole('button', { name: 'Clear completed' }).click();

  await expect(page.getByText('Faturayı Öde', { exact: true })).toHaveCount(0);
  await expect(page.getByText('malzemeleri götür', { exact: true })).toBeVisible();
});
