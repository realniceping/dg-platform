type Ticket = {
  tc_id: string;
  tcst_id: string;
  org_id: string;
  name: string;
  description?: string;
  creator_user_id: string;
  assign_user_id?: string;
  due_at?: string;
  created_at?: string;
  updated_at?: string;
  creator?: User;
  assignee?: User;
  ticketStage?: TicketStage;
};

type CreateTicketPayload = {
  name: string;
  tcst_id?: string;
  description?: string;
  assign_user_id?: string;
  due_at?: string;
};

type UpdateTicketPayload = {
  tc_id: string;
  name?: string;
  tcst_id?: string;
  description?: string;
  assign_user_id?: string;
  due_at?: string;
};

type TicketsListResponse = {
  data: Ticket[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
};
