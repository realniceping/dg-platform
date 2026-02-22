import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Drawer, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { StageForm } from '../components/TicketStages/StageForm';
import { StagesList } from '../components/TicketStages/StagesList';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchTicketStages,
  createTicketStage,
  updateTicketStage,
  deleteTicketStage,
} from '../store/api/ticketStageApi';

export const TicketStagesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: stages, isLoading } = useAppSelector((state) => state.ticketStages);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedStage, setSelectedStage] = useState<TicketStage | null>(null);

  useEffect(() => {
    dispatch(fetchTicketStages());
  }, [dispatch]);

  const handleCreateStage = async (data: CreateTicketStagePayload | UpdateTicketStagePayload) => {
    if ('tcst_id' in data) {
      // Update
      await dispatch(updateTicketStage(data as UpdateTicketStagePayload)).unwrap();
    } else {
      // Create
      await dispatch(createTicketStage(data as CreateTicketStagePayload)).unwrap();
    }
    setDrawerOpen(false);
    setSelectedStage(null);
  };

  const handleDeleteStage = async (stageId: string) => {
    await dispatch(deleteTicketStage(stageId)).unwrap();
  };

  const handleEdit = (stage: TicketStage) => {
    setSelectedStage(stage);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedStage(null);
  };

  return (
    <div style={{ padding: '24px' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>Управление этапами задач</h1>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setSelectedStage(null);
                setDrawerOpen(true);
              }}
            >
              Новый этап
            </Button>
          </div>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card loading={isLoading}>
            <StagesList
              stages={stages}
              loading={isLoading}
              onEdit={handleEdit}
              onDelete={handleDeleteStage}
            />
          </Card>
        </Col>
      </Row>

      <Drawer
        title={selectedStage ? 'Редактировать этап' : 'Создать новый этап'}
        placement="right"
        onClose={handleDrawerClose}
        open={drawerOpen}
      >
        <StageForm
          initialStage={selectedStage}
          onSubmit={handleCreateStage}
          loading={isLoading}
        />
      </Drawer>
    </div>
  );
};
