import { DatePicker, Form, Input, InputNumber } from "antd";
import type { RecordFormValues } from "./recordTypes";
import { DATE_DISPLAY_FORMAT } from "./recordTypes";

export default function RecordForm() {
  return (
    <>
      <Form.Item<RecordFormValues>
        label="Имя"
        name="name"
        rules={[
          { required: true, message: "Введите имя" },
          { min: 1, message: "Имя не может быть пустым" },
          { max: 29, message: "Имя слишком длинное" },
        ]}
      >
        <Input placeholder="Например: Иван" />
      </Form.Item>

      <Form.Item<RecordFormValues>
        label="Дата"
        name="date"
        rules={[{ required: true, message: "Выберите дату" }]}
      >
        <DatePicker
          style={{ width: "100%" }}
          format={DATE_DISPLAY_FORMAT}
          placeholder="Выберите дату"
        />
      </Form.Item>

      <Form.Item<RecordFormValues>
        label="Числовое значение"
        name="amount"
        rules={[
          { required: true, message: "Введите значение" },
          {
            validator: (_, value) => {
              if (typeof value !== "number" || Number.isNaN(value)) {
                return Promise.reject(new Error("Введите корректное число"));
              }
              if (!Number.isFinite(value)) {
                return Promise.reject(new Error("Число должно быть конечным"));
              }
              if (value < 0) {
                return Promise.reject(
                  new Error("Значение не может быть меньше 0"),
                );
              }
              return Promise.resolve();
            },
          },
        ]}
      >
        <InputNumber
          style={{ width: "100%" }}
          placeholder="Например: 42"
          step={1}
        />
      </Form.Item>
    </>
  );
}
