import { MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { Button, Card, Input } from "antd"
import { debounce } from "../../../hooks"
import { useCookies } from "react-cookie"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { GetAll } from "../../../services"
import { Caption, QueryPATH } from "../../../components"
import type { StudentType } from "../../../types"

const Students = () => {
  const navigate = useNavigate()
  const [cookies] = useCookies(["token"])
  const [search, setSearch] = useState<string>("")
  const name = debounce(search, 500)
  const { data: students = [], isLoading } = GetAll(
    [name],
    "/students",
    cookies.token,
    QueryPATH.students,
    { name }
  )
  return (
    <div className="p-5">
      <Caption title="Students" count={students.length} icon={<PlusCircleOutlined />} />
      <Input
        onChange={e => setSearch(e.target.value)}
        className="w-75! mt-5"
        allowClear
        size="large"
        placeholder="Search by name"
      />
      <ul className="flex mt-5 flex-wrap gap-5">
        {isLoading ? "Loading..." : students.map((student: StudentType) => (
          <Card
            key={student.id}
            className="border! cursor-pointer border-black!"
            title={`${student.firstName} ${student.lastName}`}
            extra={
              <Button
                onClick={() => navigate(`${student.id}`)}
                className="bg-transparent! border! text-black! border-black!"
                type="primary"
                icon={<MoreOutlined />}
              />
            }
            style={{ width: 300 }}
          >
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
          </Card>
        ))}
      </ul>
    </div>
  )
}

export default Students


