import { expect, test } from '../fixtures';

test.describe('Public clinic site', () => {
  test('Verify that the public site displays clinic name and contact info', async ({ publicPage }) => {
    await publicPage.open();

    await expect(publicPage.clinicName).toBeVisible();
    await expect(publicPage.clinicTagline).toBeVisible();
    await expect(publicPage.clinicAddress).toBeVisible();
    await expect(publicPage.clinicPhone).toBeVisible();
    await expect(publicPage.clinicEmail).toBeVisible();
    await expect(publicPage.clinicHours).toBeVisible();
  });

  test('Verify that the contact section shows social media links', async ({ publicPage }) => {
    await publicPage.open();

    await expect(publicPage.socialFacebook).toBeVisible();
    await expect(publicPage.socialInstagram).toBeVisible();
    await expect(publicPage.socialFacebook).toHaveAttribute('href', /^https:\/\//);
    await expect(publicPage.socialInstagram).toHaveAttribute('href', /^https:\/\//);
  });

  test('Verify that the contact nav link scrolls to the contact section', async ({ publicPage }) => {
    await publicPage.open();
    await publicPage.scrollToContact();

    await expect(publicPage.clinicAddress).toBeInViewport();
  });
});

test.describe('Public clinic site - banner and content', () => {
  test('Verify that the banner Services button scrolls to the services section', async ({ publicPage }) => {
    await publicPage.open();
    await publicPage.goToServicesViaBanner();

    await expect(publicPage.servicesSection).toBeInViewport();
  });

  test('Verify that the banner Contact Us button scrolls to the contact section', async ({ publicPage }) => {
    await publicPage.open();
    await publicPage.goToContactViaBanner();

    await expect(publicPage.clinicAddress).toBeInViewport();
  });

  test('Verify that the Get in Touch CTA scrolls to the contact section', async ({ publicPage }) => {
    await publicPage.open();
    await publicPage.clickGetInTouch();

    await expect(publicPage.clinicAddress).toBeInViewport();
  });

  test('Verify that the services section lists the clinic offerings', async ({ publicPage }) => {
    await publicPage.open();

    await expect(publicPage.servicesSection).toBeVisible();
    await expect(publicPage.serviceCards).toHaveCount(3);
    await expect(publicPage.serviceCards.filter({ hasText: 'Preventive Care' })).toBeVisible();
    await expect(publicPage.serviceCards.filter({ hasText: 'Restorative Dentistry' })).toBeVisible();
    await expect(publicPage.serviceCards.filter({ hasText: 'Cosmetic Dentistry' })).toBeVisible();
  });

  test('Verify that the welcome gallery displays clinic imagery', async ({ publicPage }) => {
    await publicPage.open();

    await expect(publicPage.welcomeSection).toBeVisible();
    await expect(publicPage.welcomeGalleryImages).toHaveCount(3);
    await expect(publicPage.welcomeGalleryImages.first()).toBeVisible();
  });

  test('Verify that the Strata header hero is rendered', async ({ publicPage }) => {
    await publicPage.open();

    await expect(publicPage.strataHeader).toBeVisible();
    await expect(publicPage.clinicName).toBeVisible();
  });
});