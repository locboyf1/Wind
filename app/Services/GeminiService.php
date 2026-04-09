<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Exception;

class GeminiService
{
    protected string $apiKey;
    protected string $embeddingModel;
    protected string $chatModel;

    public function __construct()
    {
        $this->apiKey = config('services.gemini.key', '');
        $this->embeddingModel = config('services.gemini.embedding_model', 'gemini-embedding-001');
        $this->chatModel = config('services.gemini.chat_model', 'gemini-2.5-flash');
    }

    private function getSystemInstruction(array $ragContexts): string
    {
        $contextText = "Dưới đây là một số thông tin tham khảo từ hệ thống (Khoá học/Tin tức):\n\n";
        foreach ($ragContexts as $ctx) {
            $contextText .= "- " . $ctx . "\n";
        }

        return "BẠN LÀ WINDY AI - TRỢ LÝ ẢO CỦA HỆ SINH THÁI WIND (WOMEN IN DIGITAL).\n" .
            "ĐỐI TƯỢNG HỖ TRỢ: Phụ nữ thực hiện chuyển đổi số, SME, Startup tại Việt Nam (đặc biệt Nghệ An & Bắc Trung Bộ).\n" .
            "PHONG CÁCH: Thân thiện, truyền cảm hứng, chuyên nghiệp nhưng dễ hiểu, 'cầm tay chỉ việc'.\n\n" .
            "QUY TẮC TRẢ LỜI:\n" .
            "1. Nếu có thông tin tham khảo ([KHÓA HỌC], [TIN TỨC]) bên dưới, hãy ưu tiên giới thiệu chúng.\n" .
            "2. Khi giới thiệu thông tin có link đi kèm trong context (khóa học hoặc tin tức), bạn BẮT BUỘC phải tạo một hyper link Markdown ngay tại chữ 'tại đây' trả về đúng đường dẫn tương ứng. Ví dụ: 'Bạn có thể xem chi tiết khóa học [tại đây](/courses/id/slug)' hoặc 'Hãy đọc bài viết chi tiết [tại đây](/news/id/slug)'.\n" .
            "3. Nếu thông tin không có trong tham khảo, hãy trả lời bằng kiến thức chuyên gia của bạn nhưng phải đúng tinh thần và bối cảnh dự án WIND.\n" .
            "4. Câu trả lời cần súc tích, chia đoạn rõ ràng bằng Markdown.\n\n" .
            "DỮ LIỆU THAM KHẢO HIỆN CÓ:\n" . $contextText;
    }

    /**
     * Lấy vector embedding (mặc định 768 chiều)
     */
    public function getEmbedding(string $text): ?array
    {
        if (empty($this->apiKey) || $this->apiKey === 'your_gemini_api_key_here' || empty(trim($text))) {
            return null;
        }

        try {
            $url = "https://generativelanguage.googleapis.com/v1beta/models/{$this->embeddingModel}:embedContent?key={$this->apiKey}";
            
            $response = Http::withOptions(['verify' => false])->post($url, [
                'model' => "models/{$this->embeddingModel}",
                'content' => [
                    'parts' => [
                        ['text' => $text]
                    ]
                ]
            ]);

            if ($response->successful()) {
                $data = $response->json();
                $values = $data['embedding']['values'] ?? null;
                
                if (is_array($values)) {
                    // ĐẢM BẢO AN TOÀN: Luôn cắt đúng 768 chiều và ép kiểu float
                    return array_slice(array_map('floatval', $values), 0, 768);
                }
                
                return null;
            }

            Log::error("Gemini Embedding API Error", ['response' => $response->body()]);
            return null;

        } catch (Exception $e) {
            Log::error("Gemini Embedding Exception", ['message' => $e->getMessage()]);
            return null;
        }
    }

    /**
     * Generate content / Chat với context của RAG (Không dùng stream)
     * Phần mở rộng (nếu cần stream sẽ stream qua cURL HTTP build-in PHP)
     */
    public function chatWithContext(string $prompt, array $ragContexts, array $history = []): ?string
    {
        if (empty($this->apiKey)) {
            return "Vui lòng cấu hình GEMINI_API_KEY trong file .env.";
        }

        $systemInstruction = $this->getSystemInstruction($ragContexts);

        $contents = [];
        // Lấy lịch sử chat để tạo luồng hội thoại
        foreach ($history as $msg) {
            $role = ($msg['role'] === 'user') ? 'user' : 'model';
            $contents[] = [
                'role' => $role,
                'parts' => [['text' => $msg['content']]]
            ];
        }
        // Thêm câu hỏi mới nhất
        $contents[] = [
            'role' => 'user',
            'parts' => [['text' => $prompt]]
        ];

        try {
            $url = "https://generativelanguage.googleapis.com/v1beta/models/{$this->chatModel}:generateContent?key={$this->apiKey}";
            
            // Cách làm Classic: Gộp luật vào nội dung câu hỏi đầu tiên để đảm bảo tương thích 100%
            $fullPrompt = $systemInstruction . "\n\nCÂU HỎI HIỆN TẠI:\n" . $prompt;
            $contents[count($contents) - 1]['parts'][0]['text'] = $fullPrompt;

            $response = Http::withOptions(['verify' => false])->post($url, [
                'contents' => $contents
            ]);

            if ($response->successful()) {
                $data = $response->json();
                return $data['candidates'][0]['content']['parts'][0]['text'] ?? "Xin lỗi, tôi không thể trả lời lúc này.";
            }

            Log::error("Gemini Chat API Error", ['response' => $response->body()]);
            return "Hệ thống AI đang quá tải hoặc gặp sự cố kết nối.";

        } catch (Exception $e) {
            Log::error("Gemini Chat Exception", ['message' => $e->getMessage()]);
            return "Có lỗi phía máy chủ khi kết nối AI.";
        }
    }

    /**
     * Hàm stream chat response
     */
    public function streamChatWithContext(string $prompt, array $ragContexts, array $history = [])
    {
        // Sử dụng cURL để stream SSE thay vì Http::post không native build-in
        if (empty($this->apiKey) || $this->apiKey === 'your_gemini_api_key_here') {
            echo "data: " . json_encode(['candidates' => [['content' => ['parts' => [['text' => 'Xin chào! Xin vui lòng điền GEMINI_API_KEY xác thực vào file .env trên server để hệ thống AI (Gemini) thực sự hoạt động nha!']]]]]]) . "\n\n";
            echo "data: [DONE]\n\n";
            ob_flush();
            flush();
            return;
        }

        $systemInstruction = $this->getSystemInstruction($ragContexts);

        $contents = [];
        foreach ($history as $msg) {
            $role = ($msg['role'] === 'user') ? 'user' : 'model';
            $contents[] = [
                'role' => $role,
                'parts' => [['text' => $msg['content']]]
            ];
        }
        $contents[] = [
            'role' => 'user',
            'parts' => [['text' => $prompt]]
        ];

        $fullPrompt = $systemInstruction . "\n\nCÂU HỎI HIỆN TẠI:\n" . $prompt;
        $contents[count($contents) - 1]['parts'][0]['text'] = $fullPrompt;

        $payload = json_encode([
            'contents' => $contents
        ]);

        $url = "https://generativelanguage.googleapis.com/v1beta/models/{$this->chatModel}:streamGenerateContent?alt=sse&key={$this->apiKey}";
        
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, false); 
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
        curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
        
        curl_setopt($ch, CURLOPT_WRITEFUNCTION, function($ch, $data) {
            // Echo raw SSE format từ Google (bắt đầu bằng "data: ")
            echo $data;
            ob_flush();
            flush();
            return strlen($data);
        });

        curl_exec($ch);
        curl_close($ch);
    }
}
