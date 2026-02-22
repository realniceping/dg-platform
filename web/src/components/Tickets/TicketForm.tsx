import React, { useEffect } from 'react';
import { Form, Input, Button, Space, message, Select, DatePicker } from 'antd';
import dayjs from 'dayjs';

import { fetchTicketStages } from '../../store/api/ticketStageApi';
import { useAppDispatch } from '../../store/hooks';

type TicketFormProps = {
  initialTicket?: Ticket | null;
  onSubmit: (data: CreateTicketPayload | UpdateTicketPayload) => Promise<void>;
  loading?: boolean;
  stages: TicketStage[];
  users: User[];
};

export const TicketForm: React.FC<TicketFormProps> = ({
  initialTicket,
  onSubmit,
  loading = false,
  stages,
  users,
}) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchTicketStages())
  }, [])

  const [form] = Form.useForm();

  const handleSubmit = async (values: any) => {
    try {
      const due_at = values.due_at ? values.due_at.toISOString() : undefined;

      const payload = {
        ...values,
        due_at,
      };

      if (initialTicket) {
        await onSubmit({
          ...payload,
          tc_id: initialTicket.tc_id,
        } as UpdateTicketPayload);
      } else {
        await onSubmit(payload as CreateTicketPayload);
      }

      if (!initialTicket) {
        form.resetFields();
        message.success('Задача успешно создана');
      } else {
        message.success('Задача успешно обновлена');
      }
    } catch (error: any) {
      message.error(error.message || 'Ошибка при сохранении задачи');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{
        name: initialTicket?.name || '',
        tcst_id: initialTicket?.tcst_id || undefined,
        description: initialTicket?.description || '',
        assign_user_id: initialTicket?.assign_user_id || undefined,
        due_at: initialTicket?.due_at ? dayjs(initialTicket.due_at) : undefined,
      }}
    >
      <Form.Item
        label="Название задачи"
        name="name"
        rules={[{ required: true, message: 'Пожалуйста, введите название задачи' }]}
      >
        <Input placeholder="Название задачи" disabled={loading} />
      </Form.Item>

      <Form.Item
        label="Этап"
        name="tcst_id"
        rules={[{ required: !initialTicket, message: 'Пожалуйста, выберите этап' }]}
      >
        <Select
          placeholder="Выберите этап"
          disabled={loading || !!initialTicket}
          options={stages.map((stage) => ({
            label: stage.name,
            value: stage.tcst_id,
          }))}
        />
      </Form.Item>

      <Form.Item label="Описание" name="description">
        <Input.TextArea
          placeholder="Описание задачи"
          disabled={loading}
          rows={4}
          maxLength={5000}
        />
      </Form.Item>

      <Form.Item label="Исполнитель" name="assign_user_id">
        <Select
          placeholder="Выберите исполнителя"
          disabled={loading}
          allowClear
          options={users.map((user) => ({
            label: user.name,
            value: user.user_id,
          }))}
        />
      </Form.Item>

      <Form.Item label="Дата сдачи" name="due_at">
        <DatePicker
          placeholder="Выберите дату"
          disabled={loading}
          showTime
          format="DD.MM.YYYY HH:mm"
        />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading}>
            {initialTicket ? 'Сохранить' : 'Создать'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};
