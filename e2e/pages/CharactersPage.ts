import type { Locator, Page } from '@playwright/test';

export class CharactersPage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly nextButton: Locator;
  readonly previousButton: Locator;
  readonly closeButton: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByRole('searchbox', {
      name: 'Search characters',
    });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.previousButton = page.getByRole('button', { name: 'Previous' });
    this.closeButton = page.getByRole('link', { name: 'Close' });
  }

  async goto() {
    await this.page.goto('/characters?page=1');
  }

  async searchFor(name: string) {
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  async goToNextPage() {
    await this.nextButton.click();
  }

  async openCharacter(name: string) {
    await this.page.getByRole('link', { name }).click();
  }

  async closeDetails() {
    await this.closeButton.click();
  }
}
