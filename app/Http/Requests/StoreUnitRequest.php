<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreUnitRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'is_new_location' => $this->boolean('is_new_location'),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $isNewLocation = $this->boolean('is_new_location');

        return [
            'is_new_location' => ['required', 'boolean'],

            'estate_id' => [
                Rule::requiredIf(! $isNewLocation),
                'nullable',
                'integer',
                Rule::exists('estate_user', 'estate_id')->where(function ($query) {
                    return $query->where('user_id', $this->user()->id);
                }),
            ],
            'block_id' => [
                Rule::requiredIf(! $isNewLocation),
                'nullable',
                'integer',
                Rule::exists('blocks', 'id')->where(function ($query) {
                    return $query->where('estate_id', $this->input('estate_id'));
                }),
            ],

            'new_estate_name' => [
                Rule::requiredIf($isNewLocation),
                'nullable',
                'string',
                'max:255',
            ],
            'new_block_name' => [
                Rule::requiredIf($isNewLocation),
                'nullable',
                'string',
                'max:50',
            ],
            'new_estate_address' => [
                Rule::requiredIf($isNewLocation),
                'nullable',
                'string',
                'max:255',
            ],
            'new_estate_city' => [
                Rule::requiredIf($isNewLocation),
                'nullable',
                'string',
                'max:100',
            ],
            'new_estate_state_id' => [
                Rule::requiredIf($isNewLocation),
                'nullable',
                'integer',
                Rule::exists('states', 'id'),
            ],

            'title' => ['required', 'string', 'max:150'],
            'unit_type_id' => ['required', 'integer', Rule::exists('unit_types', 'id')],
            'unit_status_id' => ['nullable', 'integer', Rule::exists('unit_statuses', 'id')],
            'bedrooms' => ['required', 'integer', 'min:0'],
            'bathrooms' => ['required', 'integer', 'min:0'],
            'floor_number' => ['nullable', 'integer'],
        ];
    }
}
