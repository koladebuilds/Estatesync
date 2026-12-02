<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreUnitRequest extends FormRequest
{
  
    public function authorize(): bool
    {
        return true;
    }

   
   public function rules(): array
    {
        return [
            // The master toggle switch
            'is_new_location' => ['required', 'boolean'],

            // ---------------------------------------------------------
            // SCENARIO A: User is selecting an EXISTING location
            // ---------------------------------------------------------
            'estate_id' => [
                'required_if:is_new_location,false', 
                'nullable', 
                'integer',
                // Keep your excellent security check for ownership!
                Rule::exists('estate_user', 'estate_id')->where(function ($query) {
                    return $query->where('user_id', $this->user()->id);
                }),
            ],
            'block_id' => [
                'required_if:is_new_location,false', 
                'nullable', 
                'integer',
                // Keep your check to ensure this block belongs to the selected estate
                Rule::exists('blocks', 'id')->where(function ($query) {
                    return $query->where('estate_id', $this->input('estate_id'));
                }),
            ],

            // ---------------------------------------------------------
            // SCENARIO B: User is typing a NEW location
            // ---------------------------------------------------------
            'new_estate_name' => [
                'required_if:is_new_location,true', 
                'nullable', 
                'string', 
                'max:255'
            ],
            'new_block_name' => [
                'required_if:is_new_location,true', 
                'nullable', 
                'string', 
                'max:255'
            ],
            'new_estate_address' => [
                'required_if:is_new_location,true', 
                'nullable', 
                'string', 
                'max:255'
            ],
            'new_estate_city' => [
                'required_if:is_new_location,true', 
                'nullable', 
                'string', 
                'max:255'
            ],
            'new_estate_state_id' => [
                'required_if:is_new_location,true', 
                'nullable', 
                'integer', 
                'exists:states,id'
            ],

            // ---------------------------------------------------------
            // THE UNIT (Always Required)
            // ---------------------------------------------------------
            'title' => ['required', 'string', 'max:150'],
            'unit_type_id' => ['required', 'integer', Rule::exists('unit_types', 'id')], 
            'unit_status_id' => ['required', 'integer', Rule::exists('unit_statuses', 'id')],
            'bedrooms' => ['required', 'integer', 'min:0'],
            'bathrooms' => ['required', 'integer', 'min:0'],
        ];
    }
}
