<?php

namespace App\Http\Resources\Household;

use App\Models\HouseholdTransaction;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin HouseholdTransaction
 */
class CategorySummaryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'categoryId' => $this->household_category_id,
            'categoryName' => $this->householdCategory->name,
            'icon' => $this->householdCategory->icon,
            'type' => $this->householdCategory->type,
            'totalAmount' => (int) $this->getAttribute('total_amount'),
        ];
    }
}
