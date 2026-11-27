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
  // Home Page
  private readonly page: Page;
  private readonly mainHeading: Locator;

  // Chapter 3. WebDriver Fundamentals
  private readonly webFormLink: Locator;
  private readonly navigationLink: Locator;
  private readonly dropdownMenuLink: Locator;
  private readonly mouseOverLink: Locator;
  private readonly dragAndDropLink: Locator;
  private readonly drawInCanvasLink: Locator;
  private readonly loadingImagesLink: Locator;
  private readonly slowCalculatorLink: Locator;

  // Chapter 7. The Page Object Model (POM)
  private readonly loginFormLink: Locator;
  private readonly slowLoginLink: Locator;

  constructor(page: Page) {
    // Home Page
    this.page = page;
    this.mainHeading = page.getByRole('heading', {
      level: 1,
      name: 'Hands-On Selenium WebDriver with Java'
    });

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

  async goToPage() {
    await this.page.goto('index.html');
  }

  async verifyPageLoaded() {
    await expect(this.mainHeading).toBeVisible();
  }

  // Chapter 3. WebDriver Fundamentals - Verify Presence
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

  // Chapter 3. WebDriver Fundamentals - Actions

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


  // Chapter 7. The Page Object Model (POM) - Actions

  async goToLoginForm(): Promise<LoginFormPage> {
    await this.loginFormLink.click();
    return new LoginFormPage(this.page);
  }

  async goToSlowLogin(): Promise<SlowLoginPage> {
    await this.slowLoginLink.click();
    return new SlowLoginPage(this.page);
  }

}