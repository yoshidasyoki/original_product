<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['user_id', 'household_category_id', 'record_date', 'memo', 'amount'])]
class HouseholdTransaction extends Model
{
    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<HouseholdCategory, $this>
     */
    public function householdCategory(): BelongsTo
    {
        return $this->belongsTo(HouseholdCategory::class);
    }
}
