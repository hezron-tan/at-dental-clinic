import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for the public marketing site (`/`) — Strata layout. */
export class PublicPage extends BasePage {
  /** Public home path relative to `baseURL`. */
  readonly path = '/';

  constructor(page: Page) {
    super(page);
  }

  /** Clinic display name on the public site. */
  get clinicName(): Locator {
    return this.page.getByTestId('clinic-name');
  }

  /** Clinic tagline. */
  get clinicTagline(): Locator {
    return this.page.getByTestId('clinic-tagline');
  }

  /** Clinic address in contact/info content. */
  get clinicAddress(): Locator {
    return this.page.getByTestId('clinic-address');
  }

  /** Clinic phone number. */
  get clinicPhone(): Locator {
    return this.page.getByTestId('clinic-phone');
  }

  /** Clinic email address. */
  get clinicEmail(): Locator {
    return this.page.getByTestId('clinic-email');
  }

  /** Clinic hours text. */
  get clinicHours(): Locator {
    return this.page.getByTestId('clinic-hours');
  }

  /** Facebook link in the contact section. */
  get socialFacebook(): Locator {
    return this.page.getByTestId('social-facebook');
  }

  /** Instagram link in the contact section. */
  get socialInstagram(): Locator {
    return this.page.getByTestId('social-instagram');
  }

  /** Contact Us / Get in Touch CTA in the header hero. */
  get getInTouchButton(): Locator {
    return this.page.getByTestId('get-in-touch');
  }

  /** Banner hero action buttons container. */
  get bannerActions(): Locator {
    return this.page.locator('.banner-actions');
  }

  /** "Services" button in the banner hero. */
  get bannerServicesButton(): Locator {
    return this.bannerActions.getByRole('link', { name: 'Services', exact: true });
  }

  /** "Contact Us" button in the banner hero. */
  get bannerContactButton(): Locator {
    return this.bannerActions.getByRole('link', { name: 'Contact Us', exact: true });
  }

  /** Welcome section. */
  get welcomeSection(): Locator {
    return this.page.locator('#welcome');
  }

  /** Images shown in the welcome gallery. */
  get welcomeGalleryImages(): Locator {
    return this.page.locator('#welcome .welcome-gallery img');
  }

  /** Services ("What We Offer") section. */
  get servicesSection(): Locator {
    return this.page.locator('#services');
  }

  /** Individual service offering cards. */
  get serviceCards(): Locator {
    return this.page.locator('#services .work-item');
  }

  /** Office hours section. */
  get hoursSection(): Locator {
    return this.page.locator('#hours');
  }

  /** Strata parallax header (hero). */
  get strataHeader(): Locator {
    return this.page.locator('#header');
  }

  /** Opens the public home page. */
  async open(): Promise<void> {
    await this.goto(this.path);
  }

  /** Clicks the banner hero "Services" button. */
  async goToServicesViaBanner(): Promise<void> {
    await this.bannerServicesButton.click();
  }

  /** Clicks the banner hero "Contact Us" button. */
  async goToContactViaBanner(): Promise<void> {
    await this.bannerContactButton.click();
  }

  /** Clicks the header "Contact Us" CTA (same target as get in touch). */
  async clickGetInTouch(): Promise<void> {
    await this.getInTouchButton.click();
  }

  /** Clicks Contact Us in the header hero (scrolls/jumps to the contact section). */
  async scrollToContact(): Promise<void> {
    await this.bannerContactButton.click();
  }
}