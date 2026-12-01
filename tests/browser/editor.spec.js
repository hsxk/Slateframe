const { test, expect } = require('@playwright/test');
const fs = require('node:fs/promises');
const path = require('node:path');
const { openAuthenticatedEditor } = require('./support/editor-login');

const editorPostId = process.env.SLATEFRAME_EDITOR_POST_ID;
const projectWidth = (testInfo) => testInfo.project.use.viewport?.width || 1440;

test.beforeEach(({}, testInfo) => {
	test.skip(!editorPostId, 'The WordPress browser fixture must expose an editor post.');
	test.skip(![390, 1440].includes(projectWidth(testInfo)), 'Gutenberg parity uses representative mobile and desktop widths.');
});

async function loginAndOpenEditor(page) {
	await openAuthenticatedEditor(page, editorPostId);

	const welcomeGuide = page.locator('[role="dialog"]').filter({ hasText: /Welcome to the editor/i }).first();
	try {
		await welcomeGuide.waitFor({ state: 'visible', timeout: 2_000 });
		const closeButton = welcomeGuide.getByRole('button', { name: /close/i }).first();
		await expect(closeButton).toBeVisible();
		await closeButton.click();
		await expect(welcomeGuide).toBeHidden();
	} catch (error) {
		if (await welcomeGuide.isVisible().catch(() => false)) throw error;
	}

	const frame = page.locator('iframe[name="editor-canvas"]');
	if (await frame.count()) {
		await expect(frame).toBeVisible();
		const canvas = page.frameLocator('iframe[name="editor-canvas"]');
		await expect(canvas.locator('.editor-styles-wrapper')).toBeVisible();
		return canvas;
	}

	await expect(page.locator('.editor-styles-wrapper')).toBeVisible();
	return page;
}

async function withFocusedEvidence(page, callback) {
	const chromeSuppression = await page.addStyleTag({
		content: [
			'#wpadminbar',
			'.interface-interface-skeleton__header',
			'.edit-post-header',
			'.editor-header',
			'.components-snackbar-list',
		].join(',') + ' { visibility: hidden !important; pointer-events: none !important; }',
	});
	await chromeSuppression.evaluate((node) => {
		node.dataset.slateframeEvidence = 'focused';
	});

	try {
		await callback();
	} finally {
		await chromeSuppression.evaluate((node) => node.remove()).catch(() => {});
	}

	expect(await page.locator('style[data-slateframe-evidence="focused"]').count()).toBe(0);
}

test('real Gutenberg canvas keeps Slateframe patterns valid, readable, and contained', async ({ page }, testInfo) => {
	const canvas = await loginAndOpenEditor(page);

	const invalidBlocks = await page.evaluate(() => {
		const walk = (blocks) => blocks.flatMap((block) => [block, ...walk(block.innerBlocks || [])]);
		const blocks = window.wp.data.select('core/block-editor').getBlocks();
		return walk(blocks)
			.filter((block) => block.isValid === false)
			.map((block) => block.name);
	});
	expect(invalidBlocks).toEqual([]);

	for (const selector of [
		'.slateframe-editorial-opening',
		'.slateframe-editorial-pathways',
		'.slateframe-photography-diptych',
		'.slateframe-project-grid',
		'.slateframe-knowledge-procedure',
	]) {
		await expect(canvas.locator(selector).first()).toBeVisible();
	}

	const editorSearch = canvas.locator('.browser-editor-search').first();
	await expect(editorSearch).toBeVisible();
	const editorSearchInput = editorSearch.locator('input[type="search"]').first();
	const editorSearchButton = editorSearch.locator('.wp-block-search__button').first();
	await expect(editorSearchButton).toContainText(/Search|搜索|بحث/);
	for (const control of [editorSearchInput, editorSearchButton]) {
		await expect(control).toBeVisible();
		const box = await control.boundingBox();
		expect(box?.height || 0).toBeGreaterThanOrEqual(43);
	}
	expect(await editorSearch.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);

	const photographyStarter = canvas.locator('.slateframe-photography-diptych').first();
	const starterImages = photographyStarter.locator('img');
	await expect(starterImages).toHaveCount(2);
	// Gutenberg renders a localized accessibility hint for decorative images.
	// Check the saved block attributes, which determine the public markup.
	const starterAltAttributes = await page.evaluate(() => {
		const walk = (blocks) => blocks.flatMap((block) => [block, ...walk(block.innerBlocks || [])]);
		return walk(window.wp.data.select('core/block-editor').getBlocks())
			.filter((block) => block.name === 'core/image'
				&& /\/assets\/images\/pattern-placeholder-(landscape|portrait)\.svg$/.test(block.attributes.url || ''))
			.map((block) => block.attributes.alt);
	});
	expect(starterAltAttributes).toEqual(['', '']);
	expect(await photographyStarter.locator('a').count()).toBe(0);
	const starterGeometry = await photographyStarter.evaluate((root) => ({
		rootOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
		images: [...root.querySelectorAll('img')].map((image) => ({
			src: image.currentSrc || image.src,
			width: image.getBoundingClientRect().width,
			height: image.getBoundingClientRect().height,
		})),
	}));
	expect(starterGeometry.rootOverflow).toBeLessThanOrEqual(1);
	for (const image of starterGeometry.images) {
		expect(image.src).toContain('/wp-content/themes/slateframe/assets/images/pattern-placeholder-');
		expect(image.width).toBeGreaterThan(0);
		expect(image.height).toBeGreaterThan(0);
	}

	const photographyMedia = canvas.locator('.browser-editor-photography-gallery').first();
	await expect(photographyMedia).toBeVisible();
	await expect(photographyMedia.locator('img')).toHaveCount(2);
	await expect(photographyMedia.locator('figcaption')).toHaveCount(2);

	const photographyGeometry = await photographyMedia.evaluate((gallery) => {
		const images = [...gallery.querySelectorAll('img')];
		const captions = [...gallery.querySelectorAll('figcaption')];
		return {
			tracks: getComputedStyle(gallery).gridTemplateColumns.split(' ').filter(Boolean).length,
			rootOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
			images: images.map((image) => {
				const box = image.getBoundingClientRect();
				return {
					width: box.width,
					height: box.height,
					naturalWidth: image.naturalWidth,
					naturalHeight: image.naturalHeight,
					objectFit: getComputedStyle(image).objectFit,
				};
			}),
			captions: captions.map((caption) => ({
				position: getComputedStyle(caption).position,
				wrap: getComputedStyle(caption).overflowWrap,
			})),
		};
	});
	expect(photographyGeometry.images[0].naturalWidth).toBeGreaterThan(photographyGeometry.images[0].naturalHeight);
	expect(photographyGeometry.images[1].naturalHeight).toBeGreaterThan(photographyGeometry.images[1].naturalWidth);
	for (const image of photographyGeometry.images) {
		expect(image.width).toBeGreaterThan(0);
		expect(image.height).toBeGreaterThan(0);
		expect(['contain', 'fill']).toContain(image.objectFit);
	}
	expect(photographyGeometry.captions).toEqual([
		{ position: 'static', wrap: 'anywhere' },
		{ position: 'static', wrap: 'anywhere' },
	]);
	expect(photographyGeometry.rootOverflow).toBeLessThanOrEqual(1);
	expect(photographyGeometry.tracks).toBe(projectWidth(testInfo) === 390 ? 1 : 2);

	const portfolioEvidence = canvas.locator('.browser-project-grid').first();
	await expect(portfolioEvidence).toBeVisible();
	const portfolioCards = portfolioEvidence.locator('.slateframe-project-card');
	const portfolioTitles = portfolioEvidence.locator('.wp-block-post-title');
	const portfolioCardCount = await portfolioCards.count();
	await expect(portfolioTitles).toHaveCount(portfolioCardCount);
	expect(portfolioCardCount).toBeGreaterThanOrEqual(6);
	const portfolioTitleTexts = (await portfolioTitles.allTextContents()).map((title) => title.trim());
	expect(portfolioTitleTexts.every(Boolean)).toBe(true);
	const uniquePortfolioTitles = [...new Set(portfolioTitleTexts)].sort();
	const expectedPortfolioTitles = [
		'Portable project fixture 2',
		'Portable project fixture 3',
		'Portable project fixture 4',
		'Portable project fixture 5',
		'Portable project fixture 6',
		'可迁移的项目案例 — مشروع طويل متعدد اللغات for wrapping validation',
	].sort();
	expect(uniquePortfolioTitles).toEqual(expectedPortfolioTitles);
	expect(portfolioTitleTexts).not.toContain('Portable project fixture 1');
	await expect(portfolioEvidence).not.toContainText('Hello world!');

	const root = canvas.locator('.editor-styles-wrapper').first();
	const title = canvas.locator('.wp-block-post-title').first();
	await expect(title).toBeVisible();

	// The editor canvas must use the same rem-aware fluid title scale as the
	// published Page/Entry title, including when readers enlarge root text.
	const editorDocument = canvas.locator('html');
	for (const scale of [1, 2, 4]) {
		for (const dir of ['ltr', 'rtl']) {
			await editorDocument.evaluate((node, settings) => {
				node.dir = settings.dir;
				node.style.fontSize = (settings.scale * 100) + '%';
			}, { scale, dir });
			const titleScale = await title.evaluate((node) => {
				const rootSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
				const rect = node.getBoundingClientRect();
				return {
					actual: Number.parseFloat(getComputedStyle(node).fontSize),
					expected: Math.min(4.6 * rootSize, Math.max(rootSize, window.innerWidth * 0.065)),
					left: rect.left,
					right: rect.right,
					viewportWidth: document.documentElement.clientWidth,
					mobileGutter: Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slateframe-gutter-min')) || 16,
					overflow: node.scrollWidth - node.clientWidth,
				};
			});
			expect(titleScale.actual, 'editor title scale ' + scale + ' / ' + dir).toBeCloseTo(titleScale.expected, 1);
			expect(titleScale.left, 'editor title left edge ' + scale + ' / ' + dir).toBeGreaterThanOrEqual(-1);
			expect(titleScale.right, 'editor title right edge ' + scale + ' / ' + dir).toBeLessThanOrEqual(titleScale.viewportWidth + 1);
			if (titleScale.viewportWidth <= 480) {
				expect(titleScale.left, 'editor title logical start gutter ' + scale + ' / ' + dir).toBeGreaterThanOrEqual(titleScale.mobileGutter - 1);
				expect(titleScale.right, 'editor title logical end gutter ' + scale + ' / ' + dir).toBeLessThanOrEqual(titleScale.viewportWidth - titleScale.mobileGutter + 1);
			}
			expect(titleScale.overflow, 'editor title internal overflow ' + scale + ' / ' + dir).toBeLessThanOrEqual(1);
			if (scale === 4) {
				await title.scrollIntoViewIfNeeded();
				const screenshotDir = path.resolve('test-artifacts/screenshots');
				await fs.mkdir(screenshotDir, { recursive: true });
				await page.screenshot({
					path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-title-400pct-${dir}.png`),
					fullPage: false,
				});
			}
		}
	}
	await editorDocument.evaluate((node) => {
		node.dir = 'ltr';
		node.style.fontSize = '100%';
	});

	const containment = await root.evaluate((node) => ({
		clientWidth: node.clientWidth,
		scrollWidth: node.scrollWidth,
		content: getComputedStyle(node).getPropertyValue('--slateframe-content').trim(),
		wide: getComputedStyle(node).getPropertyValue('--slateframe-wide').trim(),
	}));
	expect(containment.scrollWidth).toBeLessThanOrEqual(containment.clientWidth + 1);
	expect(containment.content).not.toBe('');
	expect(containment.wide).not.toBe('');

	const titleMetrics = await title.evaluate((node) => {
		const rect = node.getBoundingClientRect();
		const styles = getComputedStyle(node);
		return {
			right: rect.right,
			viewport: document.documentElement.clientWidth,
			maxWidth: styles.maxWidth,
			whiteSpace: styles.whiteSpace,
		};
	});
	expect(titleMetrics.right).toBeLessThanOrEqual(titleMetrics.viewport + 1);
	expect(titleMetrics.whiteSpace).not.toBe('nowrap');
	if (projectWidth(testInfo) === 1440) expect(titleMetrics.maxWidth).not.toBe('none');

	const details = canvas.locator('.wp-block-details').first();
	await expect(details).toBeVisible();
	const summary = details.locator('summary');
	await expect(summary).toBeVisible();
	expect((await summary.boundingBox())?.height || 0).toBeGreaterThanOrEqual(44);
	const nativeDisclosure = await summary.evaluate((node) => ({
		display: getComputedStyle(node).display,
		marker: getComputedStyle(node, '::marker').content,
	}));
	expect(nativeDisclosure.display).toBe('list-item');
	expect(nativeDisclosure.marker).not.toBe('none');

	const code = canvas.locator('.wp-block-code').first();
	await expect(code).toBeVisible();
	const codeStyle = await code.evaluate((node) => {
		const styles = getComputedStyle(node);
		return {
			overflowX: styles.overflowX,
			background: styles.backgroundColor,
			fontFamily: styles.fontFamily,
		};
	});
	expect(codeStyle.overflowX).toBe('auto');
	expect(codeStyle.background).not.toBe('rgba(0, 0, 0, 0)');
	expect(codeStyle.fontFamily.toLowerCase()).toMatch(/mono|consolas|liberation/);

	const table = canvas.locator('.wp-block-table').first();
	await expect(table).toBeVisible();
	const tableMetrics = await table.evaluate((node) => ({
		clientWidth: node.clientWidth,
		scrollWidth: node.scrollWidth,
		rootOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
	}));
	expect(tableMetrics.scrollWidth).toBeGreaterThanOrEqual(tableMetrics.clientWidth);
	expect(tableMetrics.rootOverflow).toBeLessThanOrEqual(1);

	const pullquote = canvas.locator('.wp-block-pullquote').first();
	await expect(pullquote).toBeVisible();
	const pullquoteStyle = await pullquote.evaluate((node) => {
		const styles = getComputedStyle(node);
		return { borderTopWidth: Number.parseFloat(styles.borderTopWidth), textAlign: styles.textAlign };
	});
	expect(pullquoteStyle.borderTopWidth).toBeGreaterThanOrEqual(1);
	expect(['start', 'left']).toContain(pullquoteStyle.textAlign);

	const knowledge = canvas.locator('.slateframe-knowledge-procedure').first();
	await knowledge.evaluate((node) => {
		node.dir = 'rtl';
		const paragraph = node.querySelector('p');
		if (paragraph) paragraph.textContent = 'العربية 中文 日本語 — a deliberately long multilingual authoring sentence that must wrap inside the Gutenberg canvas without widening it';
	});
	const rtlMetrics = await knowledge.evaluate((node) => ({
		direction: getComputedStyle(node).direction,
		rootOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
	}));
	expect(rtlMetrics.direction).toBe('rtl');
	expect(rtlMetrics.rootOverflow).toBeLessThanOrEqual(1);

	const editorStepMetrics = await knowledge.locator('ol.is-style-slateframe-steps > li').evaluateAll(nodes =>
		nodes.map(node => {
			const item = getComputedStyle(node);
			const badge = getComputedStyle(node, '::before');
			const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
			let textNode;
			while ((textNode = walker.nextNode()) && !textNode.textContent.trim()) {}
			if (!textNode) throw new Error('Missing Core list step text');
			const range = document.createRange();
			range.selectNodeContents(textNode);
			const textBox = range.getBoundingClientRect();
			const itemBox = node.getBoundingClientRect();
			const badgeWidth = parseFloat(badge.width);
			const textGap = item.direction === 'rtl'
				? itemBox.right - badgeWidth - textBox.right
				: textBox.left - itemBox.left - badgeWidth;
			return {
				padding: parseFloat(item.paddingInlineStart),
				badgeWidth,
				badgeDirection: badge.direction,
				badgeInset: item.direction === 'rtl' ? badge.right : badge.left,
				itemDirection: item.direction,
				textGap,
			};
		}));
	expect(editorStepMetrics).toHaveLength(3);
	for (const step of editorStepMetrics) {
		expect(step.badgeDirection).toBe(step.itemDirection);
		expect(step.badgeInset).toBe('0px');
		expect(step.padding).toBeGreaterThanOrEqual(step.badgeWidth + 8);
		expect(step.textGap).toBeGreaterThanOrEqual(0);
	}

	await expect(page.locator('[role="dialog"]').filter({ hasText: /Welcome to the editor/i })).toBeHidden();

	const screenshotDir = path.resolve('test-artifacts/screenshots');
	await fs.mkdir(screenshotDir, { recursive: true });

	await title.scrollIntoViewIfNeeded();
	await page.screenshot({
		path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-top.png`),
		fullPage: false,
	});

	const evidence = [
		['editorial-pathways', canvas.locator('.slateframe-editorial-pathways').first()],
		['core-search', editorSearch],
		['editorial', canvas.locator('.slateframe-editorial-opening').first()],
		['reading-table', table],
		['reading-code', code],
		['reading-disclosure', details],
		['reading-footnotes', canvas.locator('.browser-footnotes').first()],
		['reading-pullquote', pullquote],
		['photography-starter', canvas.locator('.slateframe-photography-diptych').first()],
		['photography-media', photographyMedia],
		['portfolio', portfolioEvidence],
		['knowledge', canvas.locator('.slateframe-knowledge-procedure').first()],
	];

	await withFocusedEvidence(page, async () => {
		for (const [name, region] of evidence) {
			await region.scrollIntoViewIfNeeded();
			await expect(region).toBeVisible();

			const box = await region.boundingBox();
			expect(box?.width || 0).toBeGreaterThan(0);
			expect(box?.height || 0).toBeGreaterThan(0);

			if (name === 'portfolio') {
				// A full Query Loop screenshot captures Gutenberg's virtualized blank
				// offscreen area rather than evidence of each rendered project card.
				const cards = region.locator('.slateframe-project-card');
				const count = await cards.count();
				expect(count).toBeGreaterThanOrEqual(6);
				for (const [position, index] of [
					['first', 0],
					['middle', Math.floor(count / 2)],
					['last', count - 1],
				]) {
					const card = cards.nth(index);
					await card.scrollIntoViewIfNeeded();
					await expect(card).toBeVisible();
					const geometry = await card.evaluate((node) => ({
						width: node.getBoundingClientRect().width,
						height: node.getBoundingClientRect().height,
						rootOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
					}));
					expect(geometry.width).toBeGreaterThan(180);
					expect(geometry.height).toBeGreaterThan(120);
					expect(geometry.rootOverflow).toBeLessThanOrEqual(1);
					await card.screenshot({
						path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-portfolio-${position}.png`),
					});
				}
				await cards.first().scrollIntoViewIfNeeded();
				await page.screenshot({
					path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-portfolio.png`),
					fullPage: false,
				});
				continue;
			}
			await region.screenshot({
				path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-${name}.png`),
			});
		}
	});

	await expect(page.locator('.interface-interface-skeleton__header, .editor-header').first()).toBeVisible();
});

test('real Gutenberg canvas applies native Core Footnote return control geometry', async ({ page }, testInfo) => {
	const canvas = await loginAndOpenEditor(page);
	const root = canvas.locator('.editor-styles-wrapper').first();
	const fixture = root.locator('.slateframe-editor-footnote-qa');
	await root.evaluate((node) => {
		const section = document.createElement('section');
		section.className = 'slateframe-editor-footnote-qa';
		section.innerHTML = '<p>Core reference <sup id="fnref-editor-qa"><a href="#fn-editor-qa">1</a></sup></p><ol class="wp-block-footnotes"><li id="fn-editor-qa">Editor note 日本語 中文 العربية <a href="#fnref-editor-qa" aria-label="Return to reference">↩</a></li></ol>';
		node.append(section);
	});
	try {
		const backreference = fixture.locator('.wp-block-footnotes a[href="#fnref-editor-qa"]');
		await expect(backreference).toBeVisible();
		const metrics = await backreference.evaluate((node) => {
			const box = node.getBoundingClientRect();
			return {
				width: box.width,
				height: box.height,
				control: Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--slateframe-control')),
				inlineDisplay: getComputedStyle(document.querySelector('.slateframe-editor-footnote-qa sup a')).display,
				rootOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
			};
		});
		expect(metrics.control).toBeGreaterThanOrEqual(44);
		expect(metrics.width).toBeGreaterThanOrEqual(metrics.control - 1);
		expect(metrics.height).toBeGreaterThanOrEqual(metrics.control - 1);
		expect(metrics.inlineDisplay).not.toBe('inline-flex');
		expect(metrics.rootOverflow).toBeLessThanOrEqual(1);
		await fixture.evaluate((node) => { node.dir = 'rtl'; });
		await page.emulateMedia({ forcedColors: 'active' });
		await backreference.focus();
		await expect(backreference).toBeFocused();
		expect(await backreference.evaluate((node) => getComputedStyle(node).outlineStyle)).not.toBe('none');
		const screenshotDir = path.resolve('test-artifacts/screenshots');
		await fs.mkdir(screenshotDir, { recursive: true });
		await fixture.screenshot({ path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-core-footnote-control.png`) });
	} finally {
		await fixture.evaluate((node) => node.remove()).catch(() => {});
	}
});

test('real Gutenberg Code focus ring survives keyboard navigation and forced colors', async ({ page }, testInfo) => {
	const canvas = await loginAndOpenEditor(page);
	const code = canvas.locator('.wp-block-code').first();
	await expect(code).toBeVisible();
	const editable = code.locator('[contenteditable="true"]').first();
	await expect(editable).toBeVisible();
	await editable.focus();
	await expect(editable).toBeFocused();
	await page.keyboard.press('ArrowRight');
	const normal = await code.evaluate((node) => {
		const style = getComputedStyle(node);
		return { focused: node.contains(document.activeElement), outline: style.outlineStyle, width: parseFloat(style.outlineWidth), color: style.outlineColor };
	});
	expect(normal.focused).toBe(true);
	expect(normal.outline).toBe('solid');
	expect(normal.width).toBeGreaterThan(0);
	await page.emulateMedia({ forcedColors: 'active' });
	const forced = await code.evaluate((node) => {
		const style = getComputedStyle(node);
		return { focused: node.contains(document.activeElement), outline: style.outlineStyle, width: parseFloat(style.outlineWidth), color: style.outlineColor };
	});
	expect(forced.focused).toBe(true);
	expect(forced.outline).toBe('solid');
	expect(forced.width).toBeGreaterThan(0);
	// In forced-colors mode the outline must resolve to the system Highlight color,
	// rather than merely remaining a nonzero author-defined outline.
	const systemHighlight = await code.evaluate((node) => {
		const probe = document.createElement('span');
		probe.style.color = 'Highlight';
		node.append(probe);
		try {
			return getComputedStyle(probe).color;
		} finally {
			probe.remove();
		}
	});
	expect(forced.color).toBe(systemHighlight);
	const screenshotDir = path.resolve('test-artifacts/screenshots');
	await fs.mkdir(screenshotDir, { recursive: true });
	await code.screenshot({ path: path.join(screenshotDir, `gutenberg-${testInfo.project.name}-code-keyboard-forced-colors.png`) });
});
