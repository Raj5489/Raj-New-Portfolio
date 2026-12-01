import { test, expect } from '@playwright/test'

test('page loads with title and key sections', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })

  await page.goto('/')
  await expect(page).toHaveTitle(/QA Engineer/)
  await expect(page.locator('#home')).toBeVisible()
  await expect(page.locator('#about')).toBeVisible()
  await expect(page.locator('#projects')).toBeVisible()
  await expect(page.locator('#contact')).toBeVisible()

  expect(errors).toEqual([])
})

test('navbar link smooth-scrolls to a section', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Experience' }).first().click()
  await expect(page.locator('#experience')).toBeInViewport({ timeout: 6000 })
})

test('section dots navigation is present', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: 'Section navigation' })).toBeVisible()
})

test('contact form shows validation errors when submitted empty', async ({ page }) => {
  await page.goto('/#contact')
  const form = page.locator('[data-testid="contact-form"]')
  await form.waitFor()
  await form.getByRole('button', { name: 'Send message' }).click()

  await expect(page.getByText('Please enter your name')).toBeVisible()
  await expect(page.getByText('Enter a valid email address')).toBeVisible()
  await expect(page.getByText('Message should be at least 10 characters')).toBeVisible()
})

test('contact form succeeds with valid input', async ({ page }) => {
  await page.goto('/#contact')
  const form = page.locator('[data-testid="contact-form"]')
  await form.waitFor()

  let submittedPayload: Record<string, unknown> | undefined
  await page.route('https://api.web3forms.com/submit', async (route) => {
    submittedPayload = route.request().postDataJSON() as Record<string, unknown>
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Test submission accepted.' }),
    })
  })

  await form.locator('#cf-name').fill('QA Tester')
  await form.locator('#cf-email').fill('tester@example.com')
  await form.locator('#cf-message').fill('This is a valid test message long enough to pass validation.')
  await form.getByRole('button', { name: 'Send message' }).click()

  await expect(page.getByText('Message sent!')).toBeVisible({ timeout: 10000 })
  expect(submittedPayload).toMatchObject({
    access_key: expect.any(String),
    name: 'QA Tester',
    email: 'tester@example.com',
  })
})

test('contact form shows an error when the provider rejects the message', async ({ page }) => {
  await page.goto('/#contact')
  const form = page.locator('[data-testid="contact-form"]')
  await form.waitFor()

  await page.route('https://api.web3forms.com/submit', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: false, message: 'Rejected.' }),
    })
  })

  await form.locator('#cf-name').fill('QA Tester')
  await form.locator('#cf-email').fill('tester@example.com')
  await form.locator('#cf-message').fill('This is a valid test message long enough to pass validation.')
  await form.getByRole('button', { name: 'Send message' }).click()

  await expect(page.getByText('Something went wrong. Please try again.')).toBeVisible()
})

test('Ask Raj answers a sample question', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Open Ask Raj chat/ }).click()

  const panel = page.getByTestId('ask-raj-panel')
  await panel.locator('input').fill('What did you test at FlexiFunnels?')
  await panel.getByRole('button', { name: 'Send' }).click()

  await expect(panel.getByText(/26 modules/)).toBeVisible({ timeout: 10000 })
})
