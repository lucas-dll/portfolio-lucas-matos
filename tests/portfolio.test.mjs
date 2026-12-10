import { expect, test } from '@playwright/test'

test('exibe as seções na ordem do briefing e três projetos', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lucas Matos')
  const sections = await page.locator('main > section').evaluateAll(nodes => nodes.map(node => node.id))
  expect(sections).toEqual(['inicio', 'sobre', 'formacao', 'projetos', 'certificados', 'competencias', 'contato'])
  await expect(page.getByRole('heading', { name: 'Meus projetos' })).toBeVisible()
  await expect(page.locator('#projetos article')).toHaveCount(3)
  expect(errors).toEqual([])
})

test('expande 13 credenciais distintas, filtra e recolhe com teclado', async ({ page }) => {
  await page.goto('./')
  const cards = page.locator('#certificados article:visible')
  await expect(cards).toHaveCount(6)
  const expand = page.getByRole('button', { name: 'Ver todos os certificados (13)' })
  await expand.focus()
  await page.keyboard.press('Enter')
  await expect(cards).toHaveCount(13)
  const urls = await cards.locator('a').evaluateAll(links => links.map(link => link.href))
  expect(new Set(urls).size).toBe(13)
  await page.getByRole('button', { name: 'UX/UI', exact: true }).click()
  await expect(cards).toHaveCount(2)
  await page.getByRole('button', { name: 'Mostrar menos' }).click()
  await expect(cards).toHaveCount(6)
  await expect(expand).toBeFocused()
})

test('traduz a interface e conserva o idioma ao recarregar', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: 'My projects' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'My projects' })).toBeVisible()
  await page.getByRole('button', { name: 'Português do Brasil', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
})

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`layout em ${width}px sem overflow ou mídia quebrada`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('./')
    await page.getByRole('button', { name: 'Ver todos os certificados (13)' }).click()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    for (const src of await page.locator('img').evaluateAll(images => images.map(img => img.src))) {
      expect((await request.get(src)).ok()).toBeTruthy()
    }
    const logoUrls = await page.locator('.certificate-logo, .education-brand span').evaluateAll(logos => logos.map(logo =>
      getComputedStyle(logo).maskImage.match(/url\("(.*)"\)/)?.[1],
    ))
    for (const src of new Set(logoUrls)) {
      expect(src).toBeDefined()
      expect((await request.get(src)).ok()).toBeTruthy()
    }
    const certificate = page.getByRole('link', { name: 'Ver certificado' })
    const href = await certificate.getAttribute('href')
    expect((await request.get(new URL(href, page.url()).href)).ok()).toBeTruthy()
  })
}

test('menu móvel abre, fecha com Escape e navega para Contato', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  const toggle = page.getByRole('button', { name: 'Abrir menu' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  const nav = page.getByRole('navigation', { name: 'Navegação principal' })
  await expect(nav).toBeVisible()
  await expect(nav.getByRole('link', { name: 'Sobre mim' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await toggle.click()
  await page.getByRole('navigation').getByRole('link', { name: 'Contato' }).click()
  await expect(page).toHaveURL(/#contato$/)
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test('a cor das marcas acompanha o tema e os destinos externos estão associados aos links', async ({ page }) => {
  await page.goto('./')
  await page.evaluate(() => document.documentElement.style.setProperty('--accent-color', '#c8b0f0'))
  for (const selector of ['.skill svg', '.education-brand span', '.certificate-logo']) {
    const element = page.locator(selector).first()
    const property = selector === '.skill svg' ? 'color' : 'background-color'
    await expect(element).toHaveCSS(property, 'rgb(200, 176, 240)')
  }
  const contact = page.locator('#contato')
  await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/lucas-dll')
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/lucas-matos-46a8073b0/')
  await expect(contact.getByRole('link', { name: 'lucasdll77@gmail.com' })).toHaveAttribute('href', 'mailto:lucasdll77@gmail.com')
  await expect(page.getByRole('link', { name: 'Ver demonstração' })).toHaveAttribute('href', 'https://guia-do-aluno-omega.vercel.app/')
})

test('persiste o tema claro e exibe seis categorias de competências', async ({ page }) => {
  await page.goto('./')
  const theme = page.getByRole('button', { name: 'Tema claro', exact: true })
  await theme.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(theme).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.skill-category')).toHaveCount(6)
  await expect(page.locator('#competencias .skill')).toHaveCount(18)
  await expect(page.locator('.project-gallery img')).toHaveCount(2)
})
