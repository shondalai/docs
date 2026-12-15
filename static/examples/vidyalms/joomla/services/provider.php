<?php
/** @license GNU General Public License version 3 or later */
declare(strict_types=1);

defined('_JEXEC') or die;

use Joomla\CMS\Extension\PluginInterface;
use Joomla\CMS\Factory;
use Joomla\CMS\Plugin\PluginHelper;
use Joomla\DI\Container;
use Joomla\DI\ServiceProviderInterface;
use ShondalaiExample\Plugin\System\AcademyFrame\Extension\AcademyFrame;

return new class implements ServiceProviderInterface {
    public function register(Container $container): void
    {
        $container->set(PluginInterface::class, static function (Container $container): PluginInterface {
            $plugin = new AcademyFrame((array) PluginHelper::getPlugin('system', 'academyframe'));
            $plugin->setApplication(Factory::getApplication());

            return $plugin;
        });
    }
};
