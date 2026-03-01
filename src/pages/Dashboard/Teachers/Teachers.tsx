import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { Button, Card, Input } from "antd"
import { debounce } from "../../../hooks"
import { useCookies } from "react-cookie"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { GetAll } from "../../../services"
import { Caption, QueryPATH } from "../../../components"
import type { TeacherType } from "../../../types"

const Teachers = () => {
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 500)
  const { data: teachers = [], isLoading } = GetAll(
    [name],
    "/teachers",
    cookies.token,
    QueryPATH.teachers,
    { name }
  )
  return (
    <div className="p-5">
      <Caption title="Teachers" count={teachers.length} icon={<PlusCircleOutlined />} />
      <Input
        onChange={e => setSearch(e.target.value)}
        className="w-75! mt-5"
        allowClear
        size="large"
        placeholder="Search by name"
      />
      <ul className="flex mt-5 flex-wrap gap-5">
        {isLoading ? "Loading..." : teachers.map((teacher: TeacherType) => (
          <Card
            key={teacher.id}
            className="border! cursor-pointer border-black!"
            title={`${teacher.firstName} ${teacher.lastName}`}
            extra={
              <Button
                onClick={() => navigate(`${teacher.id}`)}
                className="bg-transparent! border! text-black! border-black!"
                type="primary"
                icon={<MoreOutlined />}
              />
            }
            style={{ width: 300 }}
          >
            <p>Email: {teacher.email}</p>
            <p>Phone: {teacher.phone}</p>
          </Card>
        ))}
      </ul>
    </div>
  )
}

export default Teachers