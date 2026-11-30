"""Native Core Site Title parity and conditional presentation."""
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]


class CoreSiteTitleParity(unittest.TestCase):
    def test_conditional_editor_shared_asset(self):
        php = (ROOT / 'functions.php').read_text()
        css = (ROOT / 'assets/css/core-site-title.css').read_text()
        ci = (ROOT / '.github/workflows/quality.yml').read_text()
        for value in ("function slateframe_register_core_site_title_styles()",
                      "'core/site-title',", "slateframe_enqueue_core_block_style( 'core/site-title', 'slateframe-core-site-title', '/assets/css/core-site-title.css' );",
                      "'assets/css/core-site-title.css'",
                      "add_action( 'init', 'slateframe_register_core_site_title_styles', 20 );"):
            self.assertIn(value, php)
        self.assertIn("'assets/css/core-site-title.css'", php.split('add_editor_style(', 1)[1].split(');', 1)[0])
        for value in ('.wp-block-site-title', '.wp-block-site-title a',
                      'min-inline-size:0', 'max-inline-size:100%',
                      'min-inline-size:min(100%,var(--slateframe-control))',
                      'min-block-size:var(--slateframe-control)'):
            self.assertIn(value, css)
        # Both the Core block and its link must preserve word boundaries while
        # allowing exceptionally long unbroken site names to wrap within 320px.
        self.assertEqual(css.count('overflow-wrap:break-word;word-break:normal'), 2)
        self.assertNotIn('overflow-wrap:anywhere', css)
        self.assertLessEqual(len(css.encode()), 400)
        self.assertIn('test $(wc -c < assets/css/core-site-title.css) -le 400', ci)
        for forbidden in ('!important', 'time2log_', 'wpcode_', 'javascript', 'display:none'):
            self.assertNotIn(forbidden, css)
        self.assertNotIn('render_block_core/site-title', php)

    def test_wordpress_editor_and_visual_evidence(self):
        js = (ROOT / 'tests/browser/core-site-title-parity.spec.js').read_text()
        for value in ("wp('option', 'get', 'blogname')", 'home_url(', 'wp:site-title',
                      'core/site-title', '320, 375, 390, 412, 768, 1440, 1920',
                      "'ltr', 'rtl'", '[16, 32, 64]', 'forcedColors',
                      'AxeBuilder', 'openAuthenticatedEditor', 'blocks.serialize',
                      'blocks.parse', 'toBeFocused',
                      'core-site-title-390-rtl-200-forced-colors.png',
                      "page.goto('/?p=999999999'", "'--force'"):
            self.assertIn(value, js)
        for forbidden in ('set_theme_mod(', 'route.fulfill', 'test.only', 'test.fixme'):
            self.assertNotIn(forbidden, js)


if __name__ == '__main__':
    unittest.main()
