import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Table, Button, message, Popconfirm } from "antd";
import axios from "axios";
import { Link } from "react-router-dom";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

type Employee = {
  id: number;
  name: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  address: string;
};

const EmployeePage = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/employees");
      return res.data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (id: number) => {
      return await axios.delete(`http://localhost:3000/employees/${id}`);
    },
    onSuccess: () => {
      messageApi.success("Xóa nhân viên thành công!");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
    onError: () => {
      messageApi.error("Xóa thất bại!");
    },
  });

  const columns: ColumnsType<Employee> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      sorter: (a, b) => a.id - b.id,
      width: 70,
      className: "text-center font-bold",
    },
    {
      title: "Tên",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name, "vi"),
    },
    {
      title: "Ngày sinh",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
    },
    {
      title: "Giới tính",
      dataIndex: "gender",
      key: "gender",
      filters: [
        { text: "Nam", value: "Nam" },
        { text: "Nữ", value: "Nữ" },
      ],
      onFilter: (value, record) => record.gender === value,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Địa chỉ",
      dataIndex: "address",
      key: "address",
      sorter: (a, b) => a.address.localeCompare(b.address, "vi"),
    },
    {
      title: "Chức năng",
      key: "action",
      align: "center",
      render: (_, record) => (
        <div className="flex justify-center gap-2">
          <Link to={`/employees/${record.id}/edit`}>
            <Button type="primary">Sửa</Button>
          </Link>
          <Popconfirm
            title="Xóa nhân viên"
            description="Bạn có chắc muốn xóa nhân viên này?"
            onConfirm={() => mutation.mutate(record.id)}
            okText="Đồng ý"
            cancelText="Hủy"
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {contextHolder}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">👨‍💻 Quản Lý Nhân Viên</h1>

        <div className="mb-4">
          <Button type="dashed">
            <Link to="/employees/add">+ Thêm Nhân Viên</Link>
          </Button>
        </div>

        <Table
          loading={isLoading}
          columns={columns}
          dataSource={data}
          rowKey="id"
          bordered
          pagination={{ pageSize: 10 }}
        />
      </div>
    </div>
  );
};

export default EmployeePage;
