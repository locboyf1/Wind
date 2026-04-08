<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Services\GeminiService;
use Exception;

class UpdateModelEmbedding implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $modelClass;
    protected $modelId;
    protected string $textToEmbed;

    public function __construct($modelClass, $modelId, string $textToEmbed)
    {
        $this->modelClass = $modelClass;
        $this->modelId = $modelId;
        $this->textToEmbed = $textToEmbed;
    }

    public function handle(GeminiService $gemini): void
    {
        Log::info("--- Bat dau Job UpdateModelEmbedding ---", ['model' => $this->modelClass, 'id' => $this->modelId]);
        
        try {
            Log::info("Dang goi Gemini API...");
            $embedding = $gemini->getEmbedding($this->textToEmbed);
            
            if (!$embedding || !is_array($embedding)) {
                Log::warning("Gemini tra ve NULL cho model {$this->modelClass} ID {$this->modelId}");
                return;
            }

            if (count($embedding) > 0) {
                Log::info("Gemini OK! Lay duoc " . count($embedding) . " chieu.");
                $table = (new $this->modelClass)->getTable();
                
                Log::info("Dang update Database dung Eloquent...");
                
                $model = ($this->modelClass)::find($this->modelId);
                if ($model) {
                    $model->embedding = $embedding; 
                    $model->saveQuietly(); // Quan trọng: Không kích hoạt thêm Event nào khác
                    Log::info("Update DB Thanh cong (Quietly)!");
                } else {
                    Log::warning("Khong tim thay record model {$this->modelClass} ID {$this->modelId}");
                }
            }
        } catch (Exception $e) {
            Log::error("LOI NGHIEM TRONG TRONG JOB UpdateModelEmbedding: " . $e->getMessage(), [
                'trace' => substr($e->getTraceAsString(), 0, 500)
            ]);
            throw $e;
        }
    }
}
