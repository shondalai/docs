<?php
/**
 * Plugin Name: VidyaLMS Academy frame
 * Description: Adds a framed HTML certificate renderer to VidyaLMS.
 * Version: 1.0.0
 * Requires PHP: 8.1
 * License: GPL-3.0-or-later
 * Text Domain: vidyalms-academy-frame
 */
declare(strict_types=1);

defined('ABSPATH') || exit;

use Shondalai\VidyaLMS\Core\Registry\Certificate\CertificateRendererInterface;
use Shondalai\VidyaLMS\Core\Registry\Certificate\SupportsTemplateFormats;
use Shondalai\VidyaLMS\Core\Registry\Context\CertificateRenderContext;

add_action('vidyalms_kernel_ready', static function ($kernel): void {
    $renderers = $kernel->registries->certificateRenderers;
    if ($renderers->has('academy_frame')) {
        return;
    }

    // Load the VidyaLMS interfaces only after its kernel is available.
    $renderers->register(new class ($renderers->get('html')) implements CertificateRendererInterface, SupportsTemplateFormats {
        public function __construct(private readonly CertificateRendererInterface $html)
        {
        }

        public function key(): string
        {
            return 'academy_frame';
        }

        public function label(): string
        {
            return __('Academy frame', 'vidyalms-academy-frame');
        }

        public function supportedTemplateFormats(): array
        {
            return ['html'];
        }

        public function render(CertificateRenderContext $context): string
        {
            $language = htmlspecialchars($context->locale, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

            return '<section lang="' . $language . '" style="padding:16px;border:6px double #254a68">'
                . $this->html->render($context)
                . '</section>';
        }
    });
});
