import { test, expect } from '@playwright/test'

test('submit form', async ({ page }) => {
  await page.goto('http://localhost:9000/')

  // กรอกข้อมูลในฟอร์ม
  await page.fill('input[label="Name"]', 'Jonh Doe')
  await page.fill('input[label="Email"]', 'jonh.doe@gmail.com')
  await page.fill('input[label="Password"]', '123456')

  // กดปุ่ม Submit
  await page.click('button:has-text("Submit")')

  // ตรวจสอบ alert
  page.on('dialog', (dialog) => {
    expect(dialog.message()).toContain('Jonh Doe')
    dialog.accept()
  })
})
