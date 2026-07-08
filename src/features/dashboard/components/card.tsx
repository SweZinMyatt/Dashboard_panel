import { Button } from "#/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "#/components/ui/card"
import { TrendingDown, TrendingUp } from "lucide-react"

const cardItems = [
  {
    title: "Total Revenue",
    percent: "+12.5%",
    icon: TrendingUp,
    price: "$1,250.00",
    state: "Trending up this month",
    description: "Visitors for the last 6 months",
  },
  {
    title: "New Customers",
    percent: "-20%",
    icon: TrendingDown,
    price: "1,234",
    state: "Down 20% this period",
    description: "Acquisition needs attention",
  },
  {
    title: "Active Accounts",
    percent: "+12.5%",
    icon: TrendingUp,
    price: "45,678",
    state: "Strong user retention",
    description: "Engagement exceeds targets",
  },
  {
    title: "Growth Rate",
    percent: "+4.5%",
    icon: TrendingUp,
    price: "4.5%",
    state: "Steady performance increase",
    description: "Meets growth projections",
  },
]

function CardStock() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 my-5">
      {cardItems.map((card) => {
        const Icon = card.icon

        return (
          <Card key={card.title} className="bg-slate-100">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">
                  {card.title}
                </CardTitle>

                <Button variant="outline" className="flex items-center gap-1 text-sm px-2 rounded-xl h-6 w-18">
                  <Icon className="size-3" />
                  <span>{card.percent}</span>
                </Button>
              </div>

              <CardDescription className="text-3xl font-bold text-foreground">
                {card.price}
              </CardDescription>
            </CardHeader>

            <CardContent />

            <CardFooter className="flex flex-col font-semibold items-start gap-1">
              <p className="text-sm font-medium">
                {card.state}
              </p>
              <p className="text-xs text-muted-foreground">
                {card.description}
              </p>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}

export default CardStock