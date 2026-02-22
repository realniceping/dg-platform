<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTicketRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'tcst_id' => 'sometimes|uuid|exists:ticket_stages,tcst_id',
            'description' => 'sometimes|string|max:5000',
            'assign_user_id' => 'sometimes|uuid|nullable|exists:users,user_id',
            'due_at' => 'sometimes|date|after:now',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Название задачи обязательно',
            'name.string' => 'Название должно быть строкой',
            'name.max' => 'Название не должно превышать 255 символов',
            'tcst_id.uuid' => 'ID этапа должен быть UUID',
            'tcst_id.exists' => 'Выбранный этап не существует',
            'description.string' => 'Описание должно быть строкой',
            'description.max' => 'Описание не должно превышать 5000 символов',
            'assign_user_id.uuid' => 'ID исполнителя должен быть UUID',
            'assign_user_id.exists' => 'Выбранный исполнитель не существует',
            'due_at.date' => 'Дата сдачи должна быть корректной датой',
            'due_at.after' => 'Дата сдачи должна быть в будущем',
        ];
    }
}
