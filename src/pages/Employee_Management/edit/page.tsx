import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input, Select, DatePicker, message, Spin } from "antd";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import dayjs from "dayjs";

type FieldType = {
  name?: string;
  dateOfBirth?: string;
  gender?: string;
  email?: string;
  address?: string;
};

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["employee", id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/employees/${id}`);
      return res.data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: FieldType) => {
      return await axios.put(`http://localhost:3000/employees/${id}`, values);
    },
    onSuccess: () => {
      message.success("✅ Cập nhật nhân viên thành công!");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      navigate("/employees");
    },
    onError: () => {
      message.error("❌ Cập nhật thất bại!");
    },
  });

  const onFinish = (values: FieldType) => {
    const formattedValues = {
      ...values,
      dateOfBirth: values.dateOfBirth
        ? dayjs(values.dateOfBirth).format("YYYY-MM-DD")
        : undefined,
    };
    mutation.mutate(formattedValues);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[500px] border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          ✏️ Chỉnh Sửa Nhân Viên
        </h2>

          <Form
            name="basic"
            layout="vertical"
            initialValues={{
              name: data.name,
              dateOfBirth: data.dateOfBirth ? dayjs(data.dateOfBirth) : null,
              gender: data.gender,
              email: data.email,
              address: data.address,
            }}
            onFinish={onFinish}
          >
            <Form.Item
              label="Họ và tên"
              name="name"
              rules={[{ required: true, message: "Vui lòng nhập tên nhân viên" }]}
            >
              <Input placeholder="Nhập họ tên nhân viên..." />
            </Form.Item>

            <Form.Item
              label="Ngày sinh"
              name="dateOfBirth"
              rules={[{ required: true, message: "Vui lòng chọn ngày sinh" }]}
            >
              <DatePicker format="YYYY-MM-DD" className="w-full" />
            </Form.Item>

            <Form.Item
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

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Vui lòng nhập email" },
                { type: "email", message: "Email không hợp lệ" },
              ]}
            >
              <Input placeholder="Nhập email nhân viên..." />
            </Form.Item>

            <Form.Item
              label="Địa chỉ"
              name="address"
              rules={[{ required: true, message: "Vui lòng nhập địa chỉ" }]}
            >
              <Input placeholder="Nhập địa chỉ nhân viên..." />
            </Form.Item>

            <Form.Item className="text-center mt-6">
              <div className="flex justify-end gap-3">
                <Button onClick={() => navigate("/employees")}>Hủy</Button>
                <Button type="primary" htmlType="submit" className="px-8">
                  Lưu Thay Đổi
                </Button>
              </div>
            </Form.Item>
          </Form>
      </div>
    </div>
  );
};

export default EditEmployee;
