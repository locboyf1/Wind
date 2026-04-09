<?php

namespace App\Modules\AI\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\GeminiService;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\StreamedResponse;

class WindyApiController extends Controller
{
    public function chat(Request $request, GeminiService $gemini)
    {
        $request->validate([
            'message' => 'required|string',
            'history' => 'nullable|array'
        ]);

        $message = $request->input('message');
        $history = $request->input('history', []);

        // 1. Get embedding for user query
        $embedding = $gemini->getEmbedding($message);
        $contexts = [];

        if ($embedding && is_array($embedding)) {
            $vectorStr = '[' . implode(',', $embedding) . ']';

            // 2. Query Courses (Top 3)
            $courses = DB::table('courses')
                ->whereNotNull('embedding')
                ->selectRaw("id, title, slug, description, price, embedding <-> ?::vector as distance", [$vectorStr])
                ->orderBy('distance')
                ->limit(3)
                ->get();
                
            foreach ($courses as $c) {
                if ($c->distance < 1.0) {
                    $priceStr = $c->price > 0 ? number_format($c->price) . " VNĐ" : "Miễn phí";
                    $contexts[] = "KHÓA HỌC: '{$c->title}' (Link: /courses/{$c->id}/{$c->slug}). Mô tả: {$c->description}. Giá: {$priceStr}";
                }
            }

            // 3. Query News (Top 3)
            $news = DB::table('news')
                ->whereNotNull('embedding')
                ->selectRaw("id, title, slug, excerpt, embedding <-> ?::vector as distance", [$vectorStr])
                ->orderBy('distance')
                ->limit(3)
                ->get();

            foreach ($news as $n) {
                if ($n->distance < 1.0) {
                    $contexts[] = "TIN TỨC: '{$n->title}' (Link: /news/{$n->id}/{$n->slug}). Trích đoạn: {$n->excerpt}";
                }
            }
        }

        // 4. Stream response
        return new StreamedResponse(function () use ($gemini, $message, $contexts, $history) {
            header('Content-Type: text/event-stream');
            header('Cache-Control: no-cache');
            header('Connection: keep-alive');
            
            $gemini->streamChatWithContext($message, $contexts, $history);
        });
    }
}
