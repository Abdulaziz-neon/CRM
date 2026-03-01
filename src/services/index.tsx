import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { instance } from "../hooks";
import toast from "react-hot-toast";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { Button, Card, Space, Typography } from "antd";

const { Title } = Typography;

export const GetOne = (token: string, id?: string, url: string = "/Teachers") => {
  return useQuery({
    queryKey: [url, id],
    enabled: Boolean(id),
    queryFn: async () => {
      if (!id) throw new Error("ID required");
      const res = await instance(token).get(`${url}/${id}`);
      return res.data.data;
    },
  });
};

interface Teacher {
  id: number;
  name: string;
  groupId: number;
  groupName?: string;
  createdAt: string;
  updatedAt: string;
  stackId: number;
  stackName?: string;
  deletedAt: string | null;
}

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  groupId: number;
  groupName?: string;
  createdAt: string;
  updatedAt: string;
  stackId: number;
  stackName?: string;
  teacherId?: number;
  deletedAt: string | null;
}

export const GetOneTeacher = (
  QueryPathname: string,
  id: string | undefined,
  token: string,
  URL: string
) => {
  return useQuery<Teacher>({
    queryKey: [QueryPathname, id],
    enabled: Boolean(id),
    queryFn: async () => {
      if (!id) throw new Error("Teacher ID is required");
      const res = await instance(token).get(`${URL}/${id}`);
      return res.data.data;
    },
  });
};

export const GetOneStudent = (
  QueryPathname: string,
  id: string | undefined,
  token: string,
  URL: string
) => {
  return useQuery<Student>({
    queryKey: [QueryPathname, id],
    enabled: Boolean(id),
    queryFn: async () => {
      if (!id) throw new Error("Student ID is required");
      const res = await instance(token).get(`${URL}/${id}`);
      return res.data.data;
    },
  });
};

export const CreateTeacher = (URL: string, values: any, token: string) =>
  instance(token).post(URL, values);

export const UpdateTeacher = (URL: string, values: any, token: string) =>
  instance(token).patch(URL, values);

export const DeleteTeacher = (URL: string, token: string) =>
  instance(token).delete(URL);

export const Caption = ({
  title,
  count,
  icon,
  navigatePath,
}: {
  title: string;
  count: number;
  icon?: boolean | React.ReactNode;
  navigatePath?: string;
}) => {
  const navigate = useNavigate();
  return (
    <Card style={{ marginBottom: 20 }}>
      <Space style={{ width: "100%", justifyContent: "space-between" }}>
        <Title level={3} style={{ margin: 0 }}>
          {title} ({count})
        </Title>
        <Button
          onClick={() => navigate(navigatePath ?? "/teachers/create")}
          className="bg-blue-500! text-white! w-30 h-10!"
          icon={icon}
        >
          Create
        </Button>
      </Space>
    </Card>
  );
};

export const QueryPATH = {
  teachers: "/Teachers",
  students: "/Students",
  teachersMore: "/TeachersMore",
};

export const GetAll = (
  filerProp: any[],
  URL: string,
  token: string,
  QueryPathname: string,
  params?: any
) => {
  const data = useQuery<any[]>({
    queryKey: [QueryPathname, [...filerProp]],
    queryFn: () =>
      instance(token)
        .get(URL, { params: params ? params : {} })
        .then((res) => res.data.data),
  });
  return data;
};

export const GetById = (
  QueryPathname: string,
  id: string | undefined,
  token: string,
  URL: string
) => {
  const data = useQuery({
    queryKey: [QueryPathname, id],
    enabled: Boolean(id),
    queryFn: () =>
      instance(token)
        .get(`${URL}/${id}`)
        .then((res) => res.data.data),
  });
  return data;
};

export const Delete = (
  URL: string,
  token: string,
  id: string | undefined,
  navigate: NavigateFunction,
  QueryPathname: string,
  queryClient: QueryClient
) => {
  const data = useMutation({
    mutationFn: () => instance(token).delete(`${URL}/${id}`),
    onSuccess: () => {
      toast.success("Successfully deleted!");
      setTimeout(() => {
        navigate(-1);
        queryClient.invalidateQueries({ queryKey: [QueryPathname] });
      }, 1000);
    },
    onError: (err) => toast.error(err.message),
  });
  return data;
};

export const Create = (
  URL: string,
  token: string,
  navigate: NavigateFunction,
  queryClient: QueryClient,
  QueryPathname: string
) => {
  const data = useMutation({
    mutationFn: (body: any) => instance(token).post(URL, body),
    onSuccess: () => {
      toast.success("Successfully created!");
      setTimeout(() => {
        navigate(-1);
        queryClient.invalidateQueries({ queryKey: [QueryPathname] });
      }, 1000);
    },
    onError: (err) => toast.error(err.message),
  });
  return data;
};

export const Update = (
  URL: string,
  token: string,
  id: string | undefined,
  navigate: NavigateFunction,
  queryClient: QueryClient,
  QueryPathname1: string,
  QueryPathname2: string
) => {
  const data = useMutation({
    mutationFn: (body: any) => instance(token).patch(`${URL}/${id}`, body),
    onSuccess: () => {
      toast.success("Successfully updated!");
      setTimeout(() => {
        navigate(-1);
        queryClient.invalidateQueries({ queryKey: [QueryPathname1] });
        queryClient.invalidateQueries({ queryKey: [QueryPathname2] });
      }, 1000);
    },
    onError: (err) => toast.error(err.message),
  });
  return data;
};