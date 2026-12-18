<?php

namespace App\Http\Controllers;

use App\Services\Torob\TorobConnectorFactory;
use App\Services\Torob\TorobFeedFormatter;
use App\Services\Torob\TorobFeedService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * endpoint فید محصولات برای موتور مقایسه قیمت ترب.
 *
 * دسترسی با توکن (TOROB_FEED_TOKEN در پارامتر ?token=) محافظت می‌شود؛
 * تا زمانی که توکن پیکربندی نشده باشد، فید با 503 غیرفعال است
 * تا قیمت و موجودی به‌صورت ناخواسته عمومی نشود.
 */
class TorobFeedController extends Controller
{
    public function __construct(
        private readonly TorobFeedService $feed,
        private readonly TorobFeedFormatter $formatter,
    ) {}

    public function xml(Request $request): Response
    {
        $guard = $this->guard($request);
        if ($guard !== null) {
            return $guard;
        }

        return response($this->formatter->xml($this->feed->entries()), 200)
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    public function csv(Request $request): Response
    {
        $guard = $this->guard($request);
        if ($guard !== null) {
            return $guard;
        }

        return response($this->formatter->csv($this->feed->entries()), 200)
            ->header('Content-Type', 'text/csv; charset=UTF-8');
    }

    public function status(): JsonResponse
    {
        return response()->json(TorobConnectorFactory::make()->status());
    }

    private function guard(Request $request): ?Response
    {
        $token = config('torob.feed_token');

        if (! $token) {
            return response()->json([
                'message' => 'فید ترب غیرفعال است؛ ابتدا TOROB_FEED_TOKEN را در تنظیمات پیکربندی کنید.',
            ], 503);
        }

        if (! hash_equals($token, (string) $request->query('token'))) {
            return response()->json(['message' => 'توکن فید نامعتبر است.'], 403);
        }

        return null;
    }
}
