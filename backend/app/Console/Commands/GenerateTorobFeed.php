<?php

namespace App\Console\Commands;

use App\Services\Torob\TorobFeedFormatter;
use App\Services\Torob\TorobFeedService;
use Illuminate\Console\Command;

/**
 * تولید فایل فید ترب برای بارگذاری دستی در پنل فروشندگان
 * یا میزبانی روی مسیر عمومی، بدون باز کردن endpoint عمومی.
 */
class GenerateTorobFeed extends Command
{
    protected $signature = 'torob:feed {--format=csv : xml یا csv}';

    protected $description = 'تولید فایل فید محصولات برای ترب در storage/app/torob';

    public function handle(TorobFeedService $feed, TorobFeedFormatter $formatter): int
    {
        $format = strtolower($this->option('format'));
        if (! in_array($format, ['xml', 'csv'], true)) {
            $this->error('فرمت نامعتبر است؛ از xml یا csv استفاده کنید.');

            return self::FAILURE;
        }

        $entries = $feed->entries();

        if ($entries->isEmpty()) {
            $this->warn('هیچ محصول فعالی برای فید وجود ندارد؛ فایل خالی تولید شد.');
        }

        $content = $format === 'xml'
            ? $formatter->xml($entries)
            : $formatter->csv($entries);

        $path = storage_path("app/torob/feed.{$format}");
        if (! is_dir(dirname($path))) {
            mkdir(dirname($path), 0755, true);
        }
        file_put_contents($path, $content);

        $this->info("فید با {$entries->count()} محصول در {$path} ذخیره شد.");

        return self::SUCCESS;
    }
}
