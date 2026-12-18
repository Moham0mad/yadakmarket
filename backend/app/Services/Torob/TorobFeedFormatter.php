<?php

namespace App\Services\Torob;

use Illuminate\Support\Collection;

/**
 * فرمت‌کننده‌های خروجی فید ترب.
 * XML و CSV با فیلدهای قابل‌تنظیم از config/torob.php تولید می‌شوند
 * تا تطبیق نهایی با مستندات رسمی ترب فقط با تغییر config ممکن باشد.
 */
class TorobFeedFormatter
{
    public function xml(Collection $entries): string
    {
        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n";
        $xml .= '<products>'."\n";

        foreach ($entries as $entry) {
            $xml .= "  <product>\n";
            foreach ($entry as $field => $value) {
                $xml .= sprintf(
                    "    <%s>%s</%s>\n",
                    $field,
                    htmlspecialchars((string) $value, ENT_XML1 | ENT_COMPAT, 'UTF-8'),
                    $field
                );
            }
            $xml .= "  </product>\n";
        }

        $xml .= '</products>'."\n";

        return $xml;
    }

    public function csv(Collection $entries): string
    {
        if ($entries->isEmpty()) {
            return '';
        }

        $handle = fopen('php://temp', 'r+');

        fputcsv($handle, array_keys($entries->first()), escape: '\\');

        foreach ($entries as $entry) {
            fputcsv($handle, array_values($entry), escape: '\\');
        }

        rewind($handle);
        $csv = (string) stream_get_contents($handle);
        fclose($handle);

        return $csv;
    }
}
