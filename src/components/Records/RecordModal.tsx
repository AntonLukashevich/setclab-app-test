import { Form, Modal } from 'antd'
import { useEffect } from 'react'
import type { RecordFormValues } from './recordTypes'
import RecordForm from './RecordForm'

type RecordModalProps = {
  open: boolean
  mode: 'add' | 'edit'
  initialValues: RecordFormValues
  onCancel: () => void
  onSubmit: (values: RecordFormValues) => void | Promise<void>
}

export default function RecordModal({
  open,
  mode,
  initialValues,
  onCancel,
  onSubmit,
}: RecordModalProps) {
  const [form] = Form.useForm<RecordFormValues>()

  useEffect(() => {
    if (!open) return
    form.setFieldsValue(initialValues)
  }, [form, initialValues, open])

  const handleOk = async () => {
    const values = await form.validateFields()
    await onSubmit(values)
  }

  return (
    <Modal
      className="records-modal"
      title={mode === 'add' ? 'Добавить запись' : 'Редактировать запись'}
      open={open}
      onCancel={onCancel}
      onOk={handleOk}
      okText={mode === 'add' ? 'Добавить' : 'Сохранить'}
      cancelText="Отмена"
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <RecordForm />
      </Form>
    </Modal>
  )
}

