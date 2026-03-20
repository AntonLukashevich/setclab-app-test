import type { Dayjs } from "dayjs";

export type RecordRow = {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  amount: number;
};

export type RecordFormValues = {
  name: string;
  date: Dayjs | null;
  amount: number | null;
};

export const DATE_STORAGE_FORMAT = "YYYY-MM-DD";
export const DATE_DISPLAY_FORMAT = "DD.MM.YYYY";

export const MOCK_RECORDS: RecordRow[] = [
  {
    id: "1",
    name: "John Doe",
    date: "2026-01-01",
    amount: 100,
  },
  {
    id: "2",
    name: "Jane Doe",
    date: "2026-01-02",
    amount: 200,
  },
  {
    id: "3",
    name: "Jim Doe",
    date: "2026-01-03",
    amount: 300,
  },
];
