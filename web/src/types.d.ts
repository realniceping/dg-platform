type TicketStage = {
  tcst_id: string;
  org_id: string;
  name: string;
  color: string;
  is_completed: boolean;
  position?: number;
  created_at?: string;
  updated_at?: string;
};

type CreateTicketStagePayload = {
  name: string;
  color: string;
  is_completed?: boolean;
  position?: number;
};

type UpdateTicketStagePayload = {
  tcst_id: string;
  name?: string;
  color?: string;
  is_completed?: boolean;
  position?: number;
};
