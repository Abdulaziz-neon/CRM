import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons"
import { Button, Input } from "antd"
import { useEffect, useState, type SubmitEvent } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useCookies } from "react-cookie"
import { useQueryClient } from "@tanstack/react-query"
import { Create, GetById, Update } from "../../../services"
import { QueryPATH } from "../../../components"

const StudentsCrud = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [cookies] = useCookies(['token'])
  const { studentId } = useParams()
  const [firstName, setFirstName] = useState<string>("")
  const [lastName, setLastName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const { mutate: studentCreate, isPending } = Create(
    "/students",
    cookies.token,
    navigate,
    queryClient,
    QueryPATH.students
  )
  const { mutate: studentUpdate } = Update(
    "/students",
    cookies.token,
    studentId,
    navigate,
    queryClient,
    QueryPATH.students,
    QueryPATH.studentMore
  )
  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (studentId) {
      studentUpdate({ firstName, lastName, email, phone })
    } else {
      studentCreate({ firstName, lastName, email, phone, password })
    }
  }
  const { data: singleInfo = {} } = studentId
    ? GetById(QueryPATH.studentMore, studentId, cookies.token, "/students")
    : { data: {} }

  useEffect(() => {
    if (singleInfo && studentId) {
      setFirstName(singleInfo.firstName ?? "")
      setLastName(singleInfo.lastName ?? "")
      setEmail(singleInfo.email ?? "")
      setPhone(singleInfo.phone ?? "")
    }
  }, [singleInfo])
  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <button type="button" onClick={() => navigate(-1)}>
            <ArrowLeftOutlined className="cursor-pointer hover:scale-[1.2] duration-300 text-[25px]" />
          </button>
          <h2 className="font-bold text-[25px]">
            Student {studentId ? "update" : "create"}
          </h2>
        </div>
        <Button loading={isPending} type="primary" htmlType="submit" icon={<SaveOutlined />} size="large">
          Save
        </Button>
      </div>
      <div className="flex justify-center gap-5 m-5">
        <div className="w-[45%] flex flex-col gap-5">
          <Input
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            size="large"
            allowClear
            placeholder="First name"
            required
          />
          <Input
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            size="large"
            allowClear
            placeholder="Last name"
            required
          />
          <Input
            value={email}
            onChange={e => setEmail(e.target.value)}
            size="large"
            allowClear
            type="email"
            placeholder="Email"
            required
          />
        </div>
        <div className="w-[45%] flex flex-col gap-5">
          <Input
            value={phone}
            onChange={e => setPhone(e.target.value)}
            size="large"
            allowClear
            placeholder="+998901234567"
            required
          />
          {!studentId && (
            <Input.Password
              value={password}
              onChange={e => setPassword(e.target.value)}
              size="large"
              placeholder="Password"
              required
            />
          )}
        </div>
      </div>
    </form>
  )
}

export default StudentsCrud