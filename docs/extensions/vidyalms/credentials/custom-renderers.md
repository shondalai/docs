---
title: Add a certificate renderer
description: Register a custom HTML certificate renderer in a separate Joomla or WordPress plugin.
---

If you only need a logo or translated wording, start with [certificate settings](certificates.md). A renderer is useful when you need to apply the same presentation rule to several HTML templates. A Joomla layout override affects the page around a certificate. It cannot change how VidyaLMS generates the downloaded file.

## Try the Academy frame example

The example adds a double blue frame around an HTML certificate. It registers a new renderer named **Academy frame**. Your existing templates continue to use their current renderer.

| Platform | Example | Installation |
| --- | --- | --- |
| Joomla 6 | [Download the system plugin](/downloads/vidyalms/plg_system_academyframe.zip) | Install the ZIP under **System → Install → Extensions**. Enable **System - VidyaLMS Academy frame** under **Plugins**. |
| WordPress | [Download the plugin](/downloads/vidyalms/vidyalms-academy-frame.zip) | Open **Plugins → Add Plugin → Upload Plugin**, install the ZIP and activate it. |

Start on a test site. Both editions expose the renderer registry. **Pro** provides the template editor for selecting a new renderer. Registering an additional key in Free leaves the standard HTML certificate unchanged.

1. In Certificate Studio, copy a published **HTML** design. Open **Settings & validity** and choose **Academy frame** as its renderer.
2. Keep the verification URL in the body. Save and preview the design, then publish it and assign it to a test course.
3. Complete the course with a test learner. Download the certificate, confirm the frame appears and check that its verification address still works.

## How the example works

On Joomla, the system plugin subscribes to `onVidyaLmsKernelReady` and gets the kernel from `$event->getArgument('kernel')`. On WordPress, it registers an action on `vidyalms_kernel_ready`. The first argument is the kernel. Register your listener before the kernel boots. Keep it available for background jobs as well as web requests.

The example uses the same contract on both platforms.

```php
use Shondalai\VidyaLMS\Core\Registry\Certificate\CertificateRendererInterface;
use Shondalai\VidyaLMS\Core\Registry\Certificate\SupportsTemplateFormats;
use Shondalai\VidyaLMS\Core\Registry\Context\CertificateRenderContext;

// Inside the kernel-ready callback.
$renderers = $kernel->registries->certificateRenderers;
if (!$renderers->has('academy_frame')) {
    $renderers->register(new class ($renderers->get('html'))
        implements CertificateRendererInterface, SupportsTemplateFormats {
        public function __construct(private readonly CertificateRendererInterface $html) {}
        public function key(): string { return 'academy_frame'; }
        public function label(): string { return 'Academy frame'; }
        public function supportedTemplateFormats(): array { return ['html']; }

        public function render(CertificateRenderContext $context): string
        {
            return '<section style="padding:16px;border:6px double #254a68">'
                . $this->html->render($context)
                . '</section>';
        }
    });
}
```

- **Choose a permanent key.** VidyaLMS records this identifier with issued certificates. Keep the plugin available for future downloads. If a redesign must leave older output unchanged, register a new versioned key and keep the old implementation.
- **Use the supplied context.** It includes the template body, resolved tokens, locale and verification URL. Use `$context->isPreview()` to identify a sample. Avoid looking up a learner or the current site logo during rendering.
- **Preserve verification and escaping.** Delegating to the built-in HTML renderer keeps the template placeholders and escaped learner data. Escape any additional values you put into HTML. Keep the verification address readable.
- **Choose the right registration method.** `register()` adds a key. `replace()` changes an existing key and returns its previous provider. Replacing `html` affects every document that uses it, including older documents rendered again. Use a separate key for a new design.

The example handles HTML. Binary output uses the separate `RendersToBinary` capability. For ordinary PDF certificates, use the built-in Pro renderer.
