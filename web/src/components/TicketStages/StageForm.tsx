import React, { useState } from 'react';
import { Form, Input, Button, Space, message, ColorPicker } from 'antd';

type StageFormProps = {
  initialStage?: TicketStage | null;
  onSubmit: (data: CreateTicketStagePayload | UpdateTicketStagePayload) => Promise<void>;
  loading?: boolean;
};

export const StageForm: React.FC<StageFormProps> = ({
  initialStage,
  onSubmit,
  loading = false,
}) => {
  const [form] = Form.useForm();
  const [color, setColor] = useState<string>(initialStage?.color || '#1890ff');

  const handleSubmit = async (values: any) => {
    try {
      const payload = {
        ...values,
        color,
      };

      if (initialStage) {
        await onSubmit({
          ...payload,
          tcst_id: initialStage.tcst_id,
        });
      } else {
        await onSubmit(payload);
      }

      if (!initialStage) {
        form.resetFields();
        setColor('#1890ff');
        message.success('Этап успешно создан');
      } else {
        message.success('Этап успешно обновлен');
      }
    } catch (error: any) {
      message.error(error.message || 'Ошибка при сохранении этапа');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{
        name: initialStage?.name || '',
        is_completed: initialStage?.is_completed || false,
      }}
    >
      <Form.Item
        label="Название этапа"
        name="name"
        rules={[{ required: true, message: 'Пожалуйста, введите название этапа' }]}
      >
        <Input placeholder="Например: К выполнению, В работе, Завершено" />
      </Form.Item>

      <Form.Item label="Цвет">
        <ColorPicker
          value={color}
          onChange={(color) => setColor(color.toHexString())}
          showText
        />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" loading={loading}>
            {initialStage ? 'Сохранить' : 'Создать'}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};
