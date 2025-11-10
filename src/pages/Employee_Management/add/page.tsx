import { useMutation } from "@tanstack/react-query";
import { Button, Form, FormProps, Input, message, Select, DatePicker } from "antd";
import axios from "axios";
import dayjs from "dayjs";

type FieldType = {
  name?: string;
  dateOfBirth?: string;
  gender?: string;
  email?: string;
  address?: string;
};

const AddEmployee = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  const { mutate } = useMutation({
    mutationFn: async (employee: FieldType) => {
      try {
        return await axios.post("http://localhost:3000/employees", employee);
      } catch (error) {
        throw error;
      }
    },
    onSuccess: () => {
      messageApi.success("✅ Thêm nhân viên thành công!");
      form.resetFields();
    },
    onError: () => {
      messageApi.error("❌ Thêm nhân viên thất bại!");
    },
  });

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    const formattedValues = {
      ...values,
      dateOfBirth: dayjs(values.dateOfBirth).format("YYYY-MM-DD"),
    };
    mutate(formattedValues);
  };

  return (
    <>
      {contextHolder}
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-[500px] border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            ➕ Thêm Nhân Viên Mới
          </h2>

          <Form
            name="basic"
            form={form}
            layout="vertical"
            onFinish={onFinish}>
            <Form.Item<FieldType>
              label="Họ và tên"
              name="name"
              rules={[{ required: true, message: "Vui lòng nhập tên nhân viên" }]}
            >
              <Input placeholder="Nhập họ tên nhân viên..." />
            </Form.Item>

            <Form.Item<FieldType>
              label="Ngày sinh"
              name="dateOfBirth"
              rules={[{ required: true, message: "Vui lòng chọn ngày sinh" }]}
            >
              <DatePicker
                format="YYYY-MM-DD"
                placeholder="Chọn ngày sinh"
                className="w-full"
              />
            </Form.Item>

            <Form.Item<FieldType>
              label="Giới tính"
              name="gender"
              rules={[{ required: true, message: "Vui lòng chọn giới tính" }]}
            >
              <Select
                placeholder="Chọn giới tính"
                options={[
                  { label: "Nam", value: "Nam" },
                  { label: "Nữ", value: "Nữ" },
                ]}
              />
            </Form.Item>

            <Form.Item<FieldType>
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập email" },
                { type: "email", message: "Email không hợp lệ" },
              ]}
            >
              <Input placeholder="Nhập email nhân viên..." />
            </Form.Item>

            <Form.Item<FieldType>
              label="Địa chỉ"
              name="address"
              rules={[{ required: true, message: "Vui lòng nhập địa chỉ" }]}
            >
              <Input placeholder="Nhập địa chỉ nhân viên..." />
            </Form.Item>

            <Form.Item className="text-center mt-6">
              <Button type="primary" htmlType="submit" className="px-8">
                Lưu Nhân Viên
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </>
  );
};

export default AddEmployee;
