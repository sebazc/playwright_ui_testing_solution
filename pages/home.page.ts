import { Page, Locator, expect } from '@playwright/test';
import { WebFormPage } from './chapter3/web-form.page';
import { NavigationPage } from './chapter3/navigation.page';
import { DropdownMenuPage } from './chapter3/dropdown-menu.page';
import { MouseOverPage } from './chapter3/mouse-over.page';
import { DragAndDropPage } from './chapter3/drag-and-drop.page';
import { DrawInCanvasPage } from './chapter3/draw-in-canvas.page';
import { LoadingImagesPage } from './chapter3/loading-images.page';
import { SlowCalculatorPage } from './chapter3/slow-calculator.page';
import { LoginFormPage } from './chapter7/login-form.page';
import { SlowLoginPage } from './chapter7/slow-login.page';

export class HomePage {
  readonly page: Page;
  readonly pageUrl = 'https://bonigarcia.dev/selenium-webdriver-java/index.html';

  // Chapter 3. WebDriver Fundamentals
  readonly webFormLink: Locator;
  readonly navigationLink: Locator;
  readonly dropdownMenuLink: Locator;
  readonly mouseOverLink: Locator;
  readonly dragAndDropLink: Locator;
  readonly drawInCanvasLink: Locator;
  readonly loadingImagesLink: Locator;
  readonly slowCalculatorLink: Locator;

  // Chapter 7. The Page Object Model (POM)
  readonly loginFormLink: Locator;
  readonly slowLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Chapter 3. WebDriver Fundamentals
    this.webFormLink = page.getByRole('link', { name: 'Web form' });
    this.navigationLink = page.getByRole('link', { name: 'Navigation' });
    this.dropdownMenuLink = page.getByRole('link', { name: 'Dropdown menu' });
    this.mouseOverLink = page.getByRole('link', { name: 'Mouse over' });
    this.dragAndDropLink = page.getByRole('link', { name: 'Drag and drop' });
    this.drawInCanvasLink = page.getByRole('link', { name: 'Draw in canvas' });
    this.loadingImagesLink = page.getByRole('link', { name: 'Loading images' });
    this.slowCalculatorLink = page.getByRole('link', { name: 'Slow calculator' });

    // Chapter 7. The Page Object Model (POM)
    this.loginFormLink = page.getByRole('link', { name: 'Login form' });
    this.slowLoginLink = page.getByRole('link', { name: 'Slow login' });
  }

  async goTo() {
    await this.page.goto(this.pageUrl);
  }

  async verifyPageTitle() {
    await expect(this.page).toHaveTitle(/Selenium WebDriver Java/i);
  }

  async verifyPageLoaded() {
    await expect(this.page.locator('h1')).toBeVisible();
  }

  async getMainHeading() {
    return await this.page.locator('h1').textContent();
  }

  async verifyPageContent() {
    const content = await this.page.locator('body').textContent();
    expect(content).toBeTruthy();
  }

  // async navigateToPage(sectionId: string) {
  //   await this.page.locator(`a[href="#${sectionId}"]`).click();
  //   await expect(this.page.locator(`#${sectionId}`)).toBeVisible();
  // }


  async verifyWebDriverFundamentalsSection() {
    await expect(
      this.page.getByRole('heading', {
        name: 'Chapter 3. WebDriver Fundamentals'
      })
    ).toBeVisible();

    await expect(this.webFormLink).toBeVisible();
    await expect(this.navigationLink).toBeVisible();
    await expect(this.dropdownMenuLink).toBeVisible();
    await expect(this.mouseOverLink).toBeVisible();
    await expect(this.dragAndDropLink).toBeVisible();
    await expect(this.drawInCanvasLink).toBeVisible();
    await expect(this.loadingImagesLink).toBeVisible();
    await expect(this.slowCalculatorLink).toBeVisible();
  }

  // Chapter 3. WebDriver Fundamentals

  async goToWebForm(): Promise<WebFormPage> {
    await this.webFormLink.click();
    return new WebFormPage(this.page);
  }

  async goToNavigation(): Promise<NavigationPage> {
    await this.navigationLink.click();
    return new NavigationPage(this.page);
  }

  async goToDropdownMenu(): Promise<DropdownMenuPage> {
    await this.dropdownMenuLink.click();
    return new DropdownMenuPage(this.page);
  }

  async goToMouseOver(): Promise<MouseOverPage> {
    await this.mouseOverLink.click();
    return new MouseOverPage(this.page);
  }

  async goToDragAndDrop(): Promise<DragAndDropPage> {
    await this.dragAndDropLink.click();
    return new DragAndDropPage(this.page);
  }

  async goToDrawInCanvas(): Promise<DrawInCanvasPage> {
    await this.drawInCanvasLink.click();
    return new DrawInCanvasPage(this.page);
  }

  async goToLoadingImages(): Promise<LoadingImagesPage> {
    await this.loadingImagesLink.click();
    return new LoadingImagesPage(this.page);
  }

  async goToSlowCalculator(): Promise<SlowCalculatorPage> {
    await this.slowCalculatorLink.click();
    return new SlowCalculatorPage(this.page);
  }


  // Chapter 7. The Page Object Model (POM)

  async goToLoginForm(): Promise<LoginFormPage> {
    await this.loginFormLink.click();
    return new LoginFormPage(this.page);
  }

  async goToSlowLogin(): Promise<SlowLoginPage> {
    await this.slowLoginLink.click();
    return new SlowLoginPage(this.page);
  }

}