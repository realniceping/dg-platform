import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Drawer, Space, Spin, message, Popconfirm } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { TicketForm } from '../components/Tickets/TicketForm';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  getTicket,
  updateTicket,
  deleteTicket,
} from '../store/api/ticketApi';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ru';

dayjs.extend(relativeTime);
dayjs.locale('ru');

export const TicketDetailPage: React.FC = () => {
  const { ticketId } = useParams<{ ticketId: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentDetail, isDetailLoading, isLoading } = useAppSelector((state) => state.tickets);
  const { items: stagesList } = useAppSelector((state) => state.ticketStages);
  const { user } = useAppSelector((state) => state.auth);

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (ticketId) {
      dispatch(getTicket(ticketId));
    }
  }, [dispatch, ticketId]);

  const handleUpdate = async (data: any) => {
    if (currentDetail) {
      await dispatch(updateTicket({
        tc_id: currentDetail.tc_id,
        ...data,
      })).unwrap();
    }
    setDrawerOpen(false);
  };

  const handleDelete = async () => {
    if (currentDetail) {
      await dispatch(deleteTicket(currentDetail.tc_id)).unwrap();
      message.success('Задача успешно удалена');
      navigate('/tickets');
    }
  };

  const handleBack = () => {
    navigate('/tickets');
  };

  if (isDetailLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spin />
      </div>
    );
  }

  if (!currentDetail) {
    return (
      <div style={{ padding: '24px' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>
          Вернуться
        </Button>
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <p>Задача не найдена</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>
            Вернуться
          </Button>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col span={16}>
          <Card
            title={currentDetail.name}
            extra={
              <Space>
                <Button
                  type="primary"
                  icon={<EditOutlined />}
                  onClick={() => setDrawerOpen(true)}
                  loading={isLoading}
                >
                  Редактировать
                </Button>
                <Popconfirm
                  title="Удалить задачу?"
                  description="Это действие нельзя отменить"
                  onConfirm={handleDelete}
                  okText="Да"
                  cancelText="Нет"
                >
                  <Button danger icon={<DeleteOutlined />} loading={isLoading}>
                    Удалить
                  </Button>
                </Popconfirm>
              </Space>
            }
          >
            <div style={{ marginBottom: 24 }}>
              <h3>Описание</h3>
              <p style={{ whiteSpace: 'pre-wrap', color: '#666' }}>
                {currentDetail.description || 'Описание не заполнено'}
              </p>
            </div>
          </Card>
        </Col>

        <Col span={8}>
          <Card title="Детали">
            <div style={{ marginBottom: 16 }}>
              <p style={{ color: '#999', fontSize: 12, marginBottom: 4 }}>ЭТАП</p>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: currentDetail.ticketStage?.color,
                    marginRight: 8,
                  }}
                />
                <span>{currentDetail.ticketStage?.name}</span>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <p style={{ color: '#999', fontSize: 12, marginBottom: 4 }}>ИСПОЛНИТЕЛЬ</p>
              <p>{currentDetail.assignee?.name || '-'}</p>
            </div>

            <div style={{ marginBottom: 16 }}>
              <p style={{ color: '#999', fontSize: 12, marginBottom: 4 }}>ДАТА СДАЧИ</p>
              <p>
                {currentDetail.due_at
                  ? dayjs(currentDetail.due_at).format('DD.MM.YYYY HH:mm')
                  : '-'}
              </p>
            </div>

            <div style={{ marginBottom: 16 }}>
              <p style={{ color: '#999', fontSize: 12, marginBottom: 4 }}>СОЗДАТЕЛЬ</p>
              <p>{currentDetail.creator?.name}</p>
            </div>

            <div>
              <p style={{ color: '#999', fontSize: 12, marginBottom: 4 }}>СОЗДАНО</p>
              <p>{dayjs(currentDetail.created_at).format('DD.MM.YYYY HH:mm')}</p>
            </div>
          </Card>
        </Col>
      </Row>

      <Drawer
        title="Редактировать задачу"
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        <TicketForm
          initialTicket={currentDetail}
          onSubmit={handleUpdate}
          loading={isLoading}
          stages={stagesList}
          users={user?.organizations?.flatMap((org) => org.users) || []}
        />
      </Drawer>
    </div>
  );
};
