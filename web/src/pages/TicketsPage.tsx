import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Drawer, Button, message, Pagination } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { TicketForm } from '../components/Tickets/TicketForm';
import { TicketsList } from '../components/Tickets/TicketsList';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from '../store/api/ticketApi';
import { useNavigate } from 'react-router-dom';

export const TicketsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items, isLoading, currentPage, pageSize, total, lastPage } = useAppSelector(
    (state) => state.tickets
  );
  const { items: stagesList } = useAppSelector((state) => state.ticketStages);
  const { user } = useAppSelector((state) => state.auth);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const ticketsArray = Object.values(items);

  useEffect(() => {
    if (!user?.selected_org_id) {
      message.error('No organization selected');
      return;
    }
    dispatch(fetchTickets({ page: 1, per_page: 15 }));
  }, [dispatch, user?.selected_org_id]);

  const handleCreateTicket = async (data: CreateTicketPayload | UpdateTicketPayload) => {
    if ('tc_id' in data) {
      // Update
      await dispatch(updateTicket(data as UpdateTicketPayload)).unwrap();
    } else {
      // Create
      await dispatch(createTicket(data as CreateTicketPayload)).unwrap();
    }
    setDrawerOpen(false);
    setSelectedTicket(null);
  };

  const handleDeleteTicket = async (tc_id: string) => {
    await dispatch(deleteTicket(tc_id)).unwrap();
  };

  const handleEdit = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setSelectedTicket(null);
  };

  const handlePageChange = (page: number) => {
    dispatch(fetchTickets({ page, per_page: 15 }));
  };

  const handleTicketClick = (ticket: Ticket) => {
    navigate(`/tickets/${ticket.tc_id}`);
  };

  return (
    <div style={{ padding: '24px' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>Все задачи</h1>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setSelectedTicket(null);
                setDrawerOpen(true);
              }}
            >
              Новая задача
            </Button>
          </div>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card loading={isLoading}>
            <TicketsList
              tickets={ticketsArray}
              stages={stagesList}
              loading={isLoading}
              onEdit={handleEdit}
              onDelete={handleDeleteTicket}
              onTicketClick={handleTicketClick}
            />
          </Card>
          {total > 0 && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={total}
                onChange={handlePageChange}
              />
            </div>
          )}
        </Col>
      </Row>

      <Drawer
        title={selectedTicket ? 'Редактировать задачу' : 'Создать новую задачу'}
        placement="right"
        onClose={handleDrawerClose}
        open={drawerOpen}
      >
        <TicketForm
          initialTicket={selectedTicket}
          onSubmit={handleCreateTicket}
          loading={isLoading}
          stages={stagesList}
          users={user?.organizations?.flatMap((org) => org.users) || []}
        />
      </Drawer>
    </div>
  );
};
