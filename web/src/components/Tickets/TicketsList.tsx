import React from 'react';
import { Table, Button, Space, Tag, Popconfirm, message, Empty } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { TableColumnsType } from 'antd';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ru';

dayjs.extend(relativeTime);
dayjs.locale('ru');

type TicketsListProps = {
  tickets: Ticket[];
  stages: TicketStage[];
  loading?: boolean;
  onEdit: (ticket: Ticket) => void;
  onDelete: (tc_id: string) => Promise<void>;
  onTicketClick?: (ticket: Ticket) => void;
};

export const TicketsList: React.FC<TicketsListProps> = ({
  tickets,
  stages,
  loading = false,
  onEdit,
  onDelete,
  onTicketClick,
}) => {
  const handleDelete = async (tc_id: string) => {
    try {
      await onDelete(tc_id);
      message.success('Задача успешно удалена');
    } catch (error: any) {
      message.error(error.message || 'Ошибка при удалении задачи');
    }
  };

  // Group tickets by stage
  const groupedTickets = stages.map((stage) => ({
    stage,
    tickets: tickets.filter((t) => t.tcst_id === stage.tcst_id),
  }));

  const columns: TableColumnsType<Ticket> = [
    {
      title: 'Название',
      dataIndex: 'name',
      key: 'name',
      width: '35%',
      render: (text: string, record: Ticket) => (
        <a
          onClick={() => onTicketClick?.(record)}
          style={{ cursor: 'pointer', color: '#1890ff' }}
        >
          {text}
        </a>
      ),
    },
    {
      title: 'Исполнитель',
      dataIndex: ['assignee', 'name'],
      key: 'assignee',
      width: '20%',
      render: (text: string) => text || '-',
    },
    {
      title: 'Дата сдачи',
      dataIndex: 'due_at',
      key: 'due_at',
      width: '20%',
      render: (due_at: string) => {
        if (!due_at) return '-';
        const now = dayjs();
        const dueDate = dayjs(due_at);
        const isOverdue = dueDate.isBefore(now);
        return (
          <span>
            {dueDate.format('DD.MM.YYYY HH:mm')}
            {isOverdue && (
              <Tag color="red" style={{ marginLeft: 8 }}>
                Просрочено
              </Tag>
            )}
          </span>
        );
      },
    },
    {
      title: 'Действия',
      key: 'actions',
      width: '25%',
      render: (_, record: Ticket) => (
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
            title="Удалить задачу?"
            description="Это действие нельзя отменить"
            onConfirm={() => handleDelete(record.tc_id)}
            okText="Да"
            cancelText="Нет"
          >
            <Button type="text" danger size="small" icon={<DeleteOutlined />}>
              Удалить
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {groupedTickets.length === 0 || tickets.length === 0 ? (
        <Empty description="Нет задач" />
      ) : (
        groupedTickets.map((group) => (
          <div key={group.stage.tcst_id} style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  backgroundColor: group.stage.color,
                  marginRight: 8,
                }}
              />
              <h3 style={{ margin: 0 }}>
                {group.stage.name} ({group.tickets.length})
              </h3>
            </div>
            {group.tickets.length === 0 ? (
              <Empty description="Нет задач в этом этапе" />
            ) : (
              <Table
                columns={columns}
                dataSource={group.tickets}
                loading={loading}
                rowKey="tc_id"
                pagination={false}
                style={{ marginBottom: 16 }}
              />
            )}
          </div>
        ))
      )}
    </div>
  );
};
