import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { Button, Input, Modal, Space, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import uniqueId from "lodash/uniqueId";
import { useMemo, useState } from "react";
import type { RecordFormValues, RecordRow } from "./recordTypes";
import {
  DATE_DISPLAY_FORMAT,
  DATE_STORAGE_FORMAT,
  MOCK_RECORDS,
} from "./recordTypes";
import RecordModal from "./RecordModal";
import "./RecordsTable.css";

export default function RecordsTable() {
  const [rows, setRows] = useState<RecordRow[]>(MOCK_RECORDS);

  const [searchQuery, setSearchQuery] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalInitialValues, setModalInitialValues] =
    useState<RecordFormValues>({
      name: "",
      date: null,
      amount: null,
    });

  const closeModal = () => {
    setIsModalOpen(false);
    setMode("add");
    setEditingId(null);
  };

  const openAdd = () => {
    setMode("add");
    setEditingId(null);
    setModalInitialValues({
      name: "",
      date: null,
      amount: null,
    });
    setIsModalOpen(true);
  };

  const openEdit = (row: RecordRow) => {
    setMode("edit");
    setEditingId(row.id);
    setModalInitialValues({
      name: row.name,
      date: dayjs(row.date, DATE_STORAGE_FORMAT, true),
      amount: row.amount,
    });
    setIsModalOpen(true);
  };

  const onDelete = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
    if (editingId === id) closeModal();
  };

  const confirmDelete = (id: string, name: string) => {
    Modal.confirm({
      title: "Удалить запись?",
      content: `Запись "${name}" будет удалена!`,
      icon: <ExclamationCircleOutlined />,
      okText: "Удалить",
      cancelText: "Отмена",
      okButtonProps: { danger: true },
      centered: true,
      onOk: () => onDelete(id),
    });
  };

  const onModalSubmit = async (values: RecordFormValues) => {
    const date = values.date?.format(DATE_STORAGE_FORMAT);
    if (!date) return;

    const name = values.name.trim();

    if (mode === "add") {
      const newRow: RecordRow = {
        id: uniqueId("row_"),
        name,
        date,
        amount: values.amount ?? 0,
      };
      setRows((prev) => [...prev, newRow]);
    } else if (mode === "edit" && editingId) {
      setRows((prev) =>
        prev.map((r) =>
          r.id === editingId
            ? { ...r, name, date, amount: values.amount ?? 0 }
            : r,
        ),
      );
    }

    closeModal();
  };

  const visibleRows = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return rows;

    return rows.filter((row) => {
      const haystack = `${row.name} ${row.date} ${row.amount}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [rows, searchQuery]);

  const columns: ColumnsType<RecordRow> = [
    {
      title: "Имя",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) =>
        a.name.localeCompare(b.name, "ru", { sensitivity: "base" }),
    },
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => {
        const av = dayjs(a.date, DATE_STORAGE_FORMAT, true).valueOf();
        const bv = dayjs(b.date, DATE_STORAGE_FORMAT, true).valueOf();
        const aVal = Number.isFinite(av) ? av : Number.POSITIVE_INFINITY;
        const bVal = Number.isFinite(bv) ? bv : Number.POSITIVE_INFINITY;
        return aVal - bVal;
      },
      render: (value: string) => {
        const parsed = dayjs(value, DATE_STORAGE_FORMAT, true);
        return parsed.isValid() ? parsed.format(DATE_DISPLAY_FORMAT) : "-";
      },
    },
    {
      title: "Числовое значение",
      dataIndex: "amount",
      key: "amount",
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: "Действия",
      key: "actions",
      width: 140,
      render: (_, row) => (
        <Space>
          <Button
            type="text"
            aria-label={`Редактировать ${row.name}`}
            icon={<EditOutlined />}
            onClick={() => openEdit(row)}
          />
          <Button
            type="text"
            danger
            aria-label={`Удалить ${row.name}`}
            icon={<DeleteOutlined />}
            onClick={() => confirmDelete(row.id, row.name)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="recordsCard">
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={openAdd}
        className="recordsAddButton"
      >
        Добавить
      </Button>
      <Input
        className="recordsSearch"
        placeholder="Поиск по таблице..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        allowClear
      />
      <Table<RecordRow>
        rowKey="id"
        className="recordsTable"
        columns={columns}
        dataSource={visibleRows}
        locale={{ emptyText: "Нет данных" }}
        size="middle"
        scroll={{ x: "max-content" }}
        pagination={{ pageSize: 10, hideOnSinglePage: true }}
      />

      <RecordModal
        open={isModalOpen}
        mode={mode}
        initialValues={modalInitialValues}
        onCancel={closeModal}
        onSubmit={onModalSubmit}
      />
    </div>
  );
}
