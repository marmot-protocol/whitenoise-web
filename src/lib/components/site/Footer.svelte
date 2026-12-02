<script lang="ts">
import LanguageLinks from "#lib/components/site/LanguageLinks.svelte";
import { href, t } from "#lib/i18n/page.js";
</script>

<footer class="site-footer">
    <div class="footer-bottom site-width">
        <nav class="footer-legal-links type-small" aria-label={t("language.navigation")}>
            <LanguageLinks />
        </nav>
        <nav class="footer-legal-links type-small" aria-label={t("footer.legalNavigation")}>
            <a href={href("/privacy")}>{t("navigation.privacyPolicy")}</a>
            <a href={href("/terms")}>{t("navigation.termsOfService")}</a>
        </nav>
        <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
    </div>
</footer>
