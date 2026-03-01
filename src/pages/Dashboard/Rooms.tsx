import { DeleteFilled, PlusCircleOutlined } from "@ant-design/icons"
import { Button, Input, Modal, Popconfirm, Table } from "antd"
import { useCookies } from "react-cookie"
import { useState, type SubmitEvent } from "react"
import { useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { Caption, FormatDate} from "../../components"
import { Create, GetAll } from "../../services"
import { debounce, instance } from "../../hooks"

const QUERY_KEY = "rooms"
const Rooms = () => {
  const [cookies] = useCookies(['token'])
  const queryClient = useQueryClient()
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 500)
  const [modal, setModal] = useState<boolean>(false)
  const [roomName, setRoomName] = useState<string>("")
  const [capacity, setCapacity] = useState<string>("")
  const { data: rooms = [], isLoading } = GetAll(
    [name],
    "/rooms",
    cookies.token,
    QUERY_KEY,
    { name }
  )
  const { mutate: roomCreate, isPending: isCreating } = Create(
    "/rooms",
    cookies.token,
    () => { setModal(false); setRoomName(""); setCapacity("") },
    queryClient,
    QUERY_KEY
  )
  async function handleDelete(id: number) {
    try {
      await instance(cookies.token).delete(`/rooms/${id}`)
      toast.success("Room deleted!")
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] })
    } catch {
      toast.error("Delete failed!")
    }
  }
  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!roomName.trim()) return
    const body: any = { name: roomName }
    if (capacity) body.capacity = Number(capacity)
    roomCreate(body)
  }
  const columns = [
    {
      title: "#",
      dataIndex: "id",
      width: 60,
    },
    {
      title: "Room name",
      dataIndex: "name",
    },
    {
      title: "O'quvchilar sig'imi",
      dataIndex: "capacity",
      width: 110,
    },
    {
      title: "Ochilgan sana",
      dataIndex: "createdAt",
      render: (val: string) => FormatDate(val),
    },
    {
      title: "Harakatlar",
      width: 80,
      render: (_: any, record: any) => (
        <Popconfirm
          title="Roomni ochirmoqchimisiz?"
          onConfirm={() => handleDelete(record.id)}
        >
          <Button danger type="primary" icon={<DeleteFilled />} size="small" />
        </Popconfirm>
      ),
    },
  ]
  return (
    <div className="p-5">
      <Caption title="Rooms" count={rooms.length} icon={<PlusCircleOutlined />} />

      <div className="flex items-center justify-between mt-5 mb-4">
        <Input
          onChange={e => setSearch(e.target.value)}
          className="w-75!"
          allowClear
          size="large"
          placeholder="Search by name"
        />
        <Button onClick={() => setModal(true)} type="primary" size="large" icon={<PlusCircleOutlined />}>
          Room Qoshish
        </Button>
      </div>
      <Table
        loading={isLoading}
        columns={columns}
        dataSource={rooms.map((r: any) => ({ ...r, key: r.id }))}
        pagination={{ pageSize: 10 }}
      />
      <Modal
        open={modal}
        onCancel={() => setModal(false)}
        footer={null}
        title="Create new room"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
          <Input
            value={roomName}
            onChange={e => setRoomName(e.target.value)}
            size="large"
            placeholder="Room name"
            required
          />
          <Input
            value={capacity}
            onChange={e => setCapacity(e.target.value)}
            size="large"
            type="number"
            placeholder="Capacity (optional)"
            min={1}
          />
          <div className="flex justify-end gap-3">
            <Button onClick={() => setModal(false)}>Cancel</Button>
            <Button loading={isCreating} type="primary" htmlType="submit">
              Create
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Rooms