"""Regression contract for shared Core block stylesheet registration."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SOURCE = (ROOT / "functions.php").read_text(encoding="utf-8")
BASELINE = (
    ("slateframe_register_core_button_styles", "core/button", "slateframe-core-buttons", "/assets/css/core-buttons.css"),
    ("slateframe_register_core_query_pagination_styles", "core/query-pagination", "slateframe-core-query-pagination", "/assets/css/core-query-pagination.css"),
    ("slateframe_register_core_comments_pagination_styles", "core/comments-pagination", "slateframe-core-comments-pagination", "/assets/css/core-comments-pagination.css"),
    ("slateframe_register_core_navigation_styles", "core/navigation", "slateframe-core-navigation", "/assets/css/core-navigation.css"),
    ("slateframe_register_core_footnotes_styles", "core/footnotes", "slateframe-core-footnotes", "/assets/css/core-footnotes.css"),
    ("slateframe_register_core_tabs_styles", "core/tabs", "slateframe-core-tabs", "/assets/css/core-tabs.css"),
    ("slateframe_register_core_accordion_styles", "core/accordion", "slateframe-core-accordion", "/assets/css/core-accordion.css"),
    ("slateframe_register_core_post_navigation_styles", "core/post-navigation-link", "slateframe-core-post-navigation", "/assets/css/core-post-navigation.css"),
    ("slateframe_register_core_embed_styles", "core/embed", "slateframe-core-embed", "/assets/css/core-embed.css"),
    ("slateframe_register_core_rss_styles", "core/rss", "slateframe-core-rss", "/assets/css/core-rss.css"),
    ("slateframe_register_core_latest_posts_styles", "core/latest-posts", "slateframe-core-latest-posts", "/assets/css/core-latest-posts.css"),
    ("slateframe_register_core_latest_comments_styles", "core/latest-comments", "slateframe-core-latest-comments", "/assets/css/core-latest-comments.css"),
    ("slateframe_register_core_categories_styles", "core/categories", "slateframe-core-categories", "/assets/css/core-categories.css"),
    ("slateframe_register_core_archives_styles", "core/archives", "slateframe-core-archives", "/assets/css/core-archives.css"),
    ("slateframe_register_core_tag_cloud_styles", "core/tag-cloud", "slateframe-core-tag-cloud", "/assets/css/core-tag-cloud.css"),
    ("slateframe_register_core_page_list_styles", "core/page-list", "slateframe-core-page-list", "/assets/css/core-page-list.css"),
    ("slateframe_register_core_post_terms_styles", "core/post-terms", "slateframe-core-post-terms", "/assets/css/core-post-terms.css"),
    ("slateframe_register_core_post_comments_link_styles", "core/post-comments-link", "slateframe-core-post-comments-link", "/assets/css/core-post-comments-link.css"),
    ("slateframe_register_core_comments_title_styles", "core/comments-title", "slateframe-core-comments-title", "/assets/css/core-comments-title.css"),
    ("slateframe_register_core_comments_thread_styles", "core/comments", "slateframe-core-comments-thread", "/assets/css/core-comments-thread.css"),
    ("slateframe_register_core_post_comments_form_styles", "core/post-comments-form", "slateframe-core-post-comments-form", "/assets/css/core-post-comments-form.css"),
    ("slateframe_register_core_file_styles", "core/file", "slateframe-core-file", "/assets/css/core-file.css"),
    ("slateframe_register_core_loginout_styles", "core/loginout", "slateframe-core-loginout", "/assets/css/core-loginout.css"),
    ("slateframe_register_core_post_date_styles", "core/post-date", "slateframe-core-post-date", "/assets/css/core-post-date.css"),
    ("slateframe_register_core_post_author_name_styles", "core/post-author-name", "slateframe-core-post-author-name", "/assets/css/core-post-author-name.css"),
    ("slateframe_register_core_avatar_styles", "core/avatar", "slateframe-core-avatar", "/assets/css/core-avatar.css"),
    ("slateframe_register_core_site_logo_styles", "core/site-logo", "slateframe-core-site-logo", "/assets/css/core-site-logo.css"),
    ("slateframe_register_core_site_title_styles", "core/site-title", "slateframe-core-site-title", "/assets/css/core-site-title.css"),
    ("slateframe_register_core_site_tagline_styles", "core/site-tagline", "slateframe-core-site-tagline", "/assets/css/core-site-tagline.css"),
    ("slateframe_register_core_post_author_biography_styles", "core/post-author-biography", "slateframe-core-post-author-biography", "/assets/css/core-post-author-biography.css"),
    ("slateframe_register_core_post_comments_count_styles", "core/post-comments-count", "slateframe-core-post-comments-count", "/assets/css/core-post-comments-count.css"),
    ("slateframe_register_core_post_excerpt_styles", "core/post-excerpt", "slateframe-core-post-excerpt", "/assets/css/core-post-excerpt.css"),
    ("slateframe_register_core_read_more_styles", "core/read-more", "slateframe-core-read-more", "/assets/css/core-read-more.css"),
    ("slateframe_register_core_post_title_styles", "core/post-title", "slateframe-core-post-title", "/assets/css/core-post-title.css"),
    ("slateframe_register_core_post_featured_image_styles", "core/post-featured-image", "slateframe-core-post-featured-image", "/assets/css/core-post-featured-image.css"),
    ("slateframe_register_core_columns_styles", "core/columns", "slateframe-core-columns", "/assets/css/core-columns.css"),
    ("slateframe_register_core_group_styles", "core/group", "slateframe-core-group", "/assets/css/core-group.css"),
    ("slateframe_register_core_details_styles", "core/details", "slateframe-core-details", "/assets/css/core-details.css"),
    ("slateframe_register_core_separator_styles", "core/separator", "slateframe-core-separator", "/assets/css/core-separator.css"),
    ("slateframe_register_core_quote_styles", "core/quote", "slateframe-core-quote", "/assets/css/core-quote.css"),
    ("slateframe_register_core_pullquote_styles", "core/pullquote", "slateframe-core-pullquote", "/assets/css/core-pullquote.css"),
    ("slateframe_register_core_query_no_results_styles", "core/query-no-results", "slateframe-core-query-no-results", "/assets/css/core-query-no-results.css"),
    ("slateframe_register_core_table_styles", "core/table", "slateframe-core-table", "/assets/css/core-table.css"),
    ("slateframe_register_core_paragraph_styles", "core/paragraph", "slateframe-core-paragraph", "/assets/css/core-paragraph.css"),
    ("slateframe_register_core_heading_styles", "core/heading", "slateframe-core-heading", "/assets/css/core-heading.css"),
    ("slateframe_register_core_image_styles", "core/image", "slateframe-core-image", "/assets/css/core-image.css"),
)


class CoreStyleRegistrationTest(unittest.TestCase):
    def test_shared_helper_preserves_wordpress_style_arguments(self):
        helper = re.search(
            r"function slateframe_enqueue_core_block_style\([^\n]+\) \{.*?^\}",
            SOURCE, re.M | re.S,
        )
        self.assertIsNotNone(helper)
        for token in (
            "wp_enqueue_block_style(",
            "$block_name,",
            "'handle' => $handle",
            "'src'    => get_template_directory_uri() . $relative_path",
            "'path'   => get_template_directory() . $relative_path",
            "'ver'    => wp_get_theme()->get( 'Version' )",
        ):
            self.assertIn(token, helper.group())

    def test_all_conditional_styles_share_one_registration_entry_point(self):
        helper_definitions = re.findall(
            r"function\\s+slateframe_enqueue_core_block_style\\s*\\(", SOURCE
        )
        helper_references = re.findall(
            r"\\bslateframe_enqueue_core_block_style\\s*\\(", SOURCE
        )
        direct_wordpress_registrations = re.findall(
            r"\\bwp_enqueue_block_style\\s*\\(", SOURCE
        )

        self.assertEqual(1, len(helper_definitions))
        self.assertEqual(48, len(helper_references) - len(helper_definitions))
        self.assertEqual(1, len(direct_wordpress_registrations))

    def test_existing_registrations_keep_handles_paths_and_hooks(self):
        for callback, block, handle, asset in BASELINE:
            with self.subTest(block=block):
                body = re.search(
                    rf"function {callback}\(\) \{{.*?^\}}", SOURCE, re.M | re.S,
                )
                self.assertIsNotNone(body)
                self.assertIn(
                    f"slateframe_enqueue_core_block_style( '{block}', '{handle}', '{asset}' );",
                    body.group(),
                )
                self.assertIn(f"add_action( 'init', '{callback}', 20 );", SOURCE)
                self.assertTrue((ROOT / asset.lstrip("/")).is_file())

    def test_grouped_registrations_keep_their_assets(self):
        for callback, blocks in (
            ("slateframe_register_core_archive_heading_styles", ("query-title", "term-description")),
            ("slateframe_register_core_av_styles", ("video", "audio")),
        ):
            with self.subTest(callback=callback):
                body = re.search(
                    rf"function {callback}\(\) \{{.*?^\}}", SOURCE, re.M | re.S,
                )
                self.assertIsNotNone(body)
                self.assertIn(f"foreach ( array( '{blocks[0]}', '{blocks[1]}' ) as $block )", body.group())
                self.assertIn(
                    "slateframe_enqueue_core_block_style( 'core/' . $block, "
                    "'slateframe-core-' . $block, '/assets/css/core-' . $block . '.css' );",
                    body.group(),
                )
                self.assertIn(f"add_action( 'init', '{callback}', 20 );", SOURCE)
                for block in blocks:
                    self.assertTrue((ROOT / f"assets/css/core-{block}.css").is_file())

    def test_optional_blocks_still_require_core_registration(self):
        for block in ("tabs", "accordion"):
            with self.subTest(block=block):
                body = re.search(
                    rf"function slateframe_register_core_{block}_styles\(\) \{{.*?^\}}",
                    SOURCE, re.M | re.S,
                )
                self.assertIsNotNone(body)
                self.assertLess(
                    body.group().index(f"is_registered( 'core/{block}' )"),
                    body.group().index("slateframe_enqueue_core_block_style("),
                )
                self.assertIn("return;", body.group())


if __name__ == "__main__":
    unittest.main()
