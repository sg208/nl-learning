import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const firstQuestion = (page: Page) => page.locator('[data-question-id]:visible').first();

test.describe('AI-drafted practice questions', () => {
  test('EN page says the questions are AI-drafted and keeps the DUO note', async ({ page }) => {
    await page.goto('/practice');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByText(/drafted by AI from the study notes/i)).toBeVisible();
    await expect(page.getByText(/a person is still checking them/i)).toBeVisible();
    await expect(page.getByRole('complementary', { name: /drafted by AI/i })).toContainText(
      'not an official DUO or government product',
    );
  });

  test('shows one question at a time and announces feedback', async ({ page }) => {
    await page.goto('/practice');
    await expect(page.locator('[data-question-id]:visible')).toHaveCount(1);
    await expect(page.getByText(/Question 1 of \d+/)).toBeVisible();

    const question = firstQuestion(page);
    await page.getByRole('button', { name: 'Check answer' }).click();
    await expect(page.getByRole('status')).toHaveText(/Pick an answer first/);

    await question.getByRole('radio').first().check();
    await page.getByRole('button', { name: 'Check answer' }).click();
    await expect(page.getByRole('status')).toHaveText(
      /^Not quite\. The right answer is Your GP \(huisarts\)\./,
    );

    const noteLink = question.getByRole('link');
    await expect(question.getByText('From the note')).toBeVisible();
    await expect(noteLink).toHaveAttribute('href', /^\/knm#topics\/[a-z]+\//);

    await page.getByRole('button', { name: 'Next question' }).click();
    await expect(page.locator('[data-practice-progress]')).toHaveText(/Question 2 of \d+/);
    await expect(page.getByRole('status')).toHaveText(/Question 2 of \d+/);
  });

  test('works with the keyboard alone', async ({ page }) => {
    await page.goto('/practice#topic-wonen');
    await expect(page.getByLabel('Choose a topic')).toHaveValue('wonen');
    const question = firstQuestion(page);
    await question.getByRole('radio').first().focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText(/^Correct\./);
    await expect(page.getByRole('button', { name: 'Next question' })).toBeFocused();
  });

  test('note link opens the cited study note', async ({ page }) => {
    await page.goto('/practice#topic-wonen');
    const question = firstQuestion(page);
    await question.getByRole('radio').first().check();
    await page.getByRole('button', { name: 'Check answer' }).click();
    await question.getByRole('link').click();
    await expect(page).toHaveURL(/\/knm#topics\/wonen/);
    await expect(page.locator('#knm-app')).toBeVisible();
  });

  test('shows a score after the last question of a topic', async ({ page }) => {
    await page.goto('/practice#topic-cultuur');
    const total = 10;
    await expect(page.getByText(`Question 1 of ${total}`)).toBeVisible();
    for (let step = 0; step < total; step += 1) {
      await firstQuestion(page).getByRole('radio').first().check();
      await page.getByRole('button', { name: 'Check answer' }).click();
      const nextName = step === total - 1 ? 'See your score' : 'Next question';
      await page.getByRole('button', { name: nextName }).click();
    }
    await expect(page.getByRole('heading', { name: 'Your score' })).toBeFocused();
    // Only cultuur-08 and cultuur-10 have the first option as the right answer.
    await expect(page.getByText('You got 2 of 10 right.')).toBeVisible();
  });

  test('NL page uses Dutch copy and Dutch note links', async ({ page }) => {
    await page.goto('/nl/practice');
    await expect(page.locator('html')).toHaveAttribute('lang', 'nl');
    await expect(page.getByText(/door AI opgesteld/i)).toBeVisible();
    const question = firstQuestion(page);
    await question.getByRole('radio').first().check();
    await page.getByRole('button', { name: 'Controleer antwoord' }).click();
    await expect(question.getByRole('link')).toHaveAttribute('href', /^\/nl\/knm#topics\//);
  });

  test('has no axe violations before and after answering', async ({ page }) => {
    await page.goto('/practice');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await firstQuestion(page).getByRole('radio').first().check();
    await page.getByRole('button', { name: 'Check answer' }).click();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });

  test('fits a 360px screen without sideways scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/practice');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('lists every question with a reveal for the answer and the note', async ({ page }) => {
      await page.goto('/practice');
      const questions = page.locator('[data-question-id]');
      await expect(questions).toHaveCount(80);
      const question = questions.first();
      await question.getByText('Show the answer').click();
      await expect(question.getByText('From the note')).toBeVisible();
      await expect(question.getByRole('link')).toHaveAttribute('href', /^\/knm#topics\//);
    });
  });
});
