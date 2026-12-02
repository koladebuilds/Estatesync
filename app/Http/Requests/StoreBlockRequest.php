<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBlockRequest extends FormRequest
{
   
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
           'name' => ['required', 'string', 'max:255'],
           'estate_id' => [
                'required',
                'integer',
                Rule::exists('estate_user', 'estate_id')->where(function ($query){
                    return $query->where('user_id', $this->user()->id);
                }),
           ]
        ];
    }
}
