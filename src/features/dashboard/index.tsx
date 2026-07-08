import CardStock from "./components/card"
import { VisitorChart } from "./components/visitorChart"

function Dashboard() {
  return (
    <div className="ms-5">
    <CardStock/>
    <VisitorChart/>
    </div>
  )
}

export default Dashboard