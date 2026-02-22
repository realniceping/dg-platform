import React from 'react';
import { Table, Button, Space, Tag, Popconfirm, message } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { TableColumnsType } from 'antd';

type StagesListProps = {
  stages: TicketStage[];
  loading?: boolean;
  onEdit: (stage: TicketStage) => void;
  onDelete: (stageId: string) => Promise<void>;
};

export const StagesList: React.FC<StagesListProps> = ({
  stages,
  loading = false,
  onEdit,
  onDelete,
}) => {
  const handleDelete = async (stageId: string) => {
    try {
      await onDelete(stageId);
      message.success('Этап успешно удален');
    } catch (error: any) {
      message.error(error.message || 'Ошибка при удалении этапа');
    }
  };

  const columns: TableColumnsType<TicketStage> = [
    {
      title: 'Название',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: TicketStage) => (
        <Space>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: '50%',
              backgroundColor: record.color,
              border: '1px solid #ddd',
            }}
          />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: 'Статус',
      dataIndex: 'is_completed',
      key: 'is_completed',
      render: (isCompleted: boolean) => (
        <Tag color={isCompleted ? 'green' : 'blue'}>
          {isCompleted ? 'Завершено' : 'Активно'}
        </Tag>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record: TicketStage) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Редактировать
          </Button>
          <Popconfirm
            title="Удалить этап?"
            description="Это действие нельзя отменить"
            onConfirm={() => handleDelete(record.tcst_id)}
            okText="Да"
            cancelText="Нет"
          >
            <Button
              type="text"
              danger
              size="small"
              icon={<DeleteOutlined />}
            >
              Удалить
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={stages}
      loading={loading}
      rowKey="tcst_id"
      pagination={false}
    />
  );
};
