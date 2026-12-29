<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'currency'])]
class InvestmentProduct extends Model
{
    /**
     * @return HasMany<MarketPrice, $this>
     */
    public function marketPrices(): HasMany
    {
        return $this->hasMany(MarketPrice::class);
    }
}
