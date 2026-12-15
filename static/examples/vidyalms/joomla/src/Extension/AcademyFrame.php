<?php
/** @license GNU General Public License version 3 or later */
declare(strict_types=1);

namespace ShondalaiExample\Plugin\System\AcademyFrame\Extension;

defined('_JEXEC') or die;

use Joomla\CMS\Language\Text;
use Joomla\CMS\Plugin\CMSPlugin;
use Joomla\Event\EventInterface;
use Joomla\Event\SubscriberInterface;
use Shondalai\VidyaLMS\Core\Registry\Certificate\CertificateRendererInterface;
use Shondalai\VidyaLMS\Core\Registry\Certificate\SupportsTemplateFormats;
use Shondalai\VidyaLMS\Core\Registry\Context\CertificateRenderContext;

final class AcademyFrame extends CMSPlugin implements SubscriberInterface
{
    protected $autoloadLanguage = true;

    public static function getSubscribedEvents(): array
    {
        return ['onVidyaLmsKernelReady' => 'registerRenderer'];
    }

    public function registerRenderer(EventInterface $event): void
    {
        $kernel = $event->getArgument('kernel');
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
                return Text::_('PLG_SYSTEM_ACADEMYFRAME_LABEL');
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
    }
}
