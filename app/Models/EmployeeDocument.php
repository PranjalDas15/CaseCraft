<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeDocument extends Model
{
    protected $table = 'employee_documents';

    protected $primaryKey = 'emp_document_id';

    protected $fillable = [
        'emp_id',
        'identification_proof_type',
        'identification_proof_file',
        'address_proof_type',
        'address_proof_file',
        'pan_number',
        'pan_card_file',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employees::class, 'emp_id', 'emp_id');
    }
}
