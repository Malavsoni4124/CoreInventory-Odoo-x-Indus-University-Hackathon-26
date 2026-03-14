import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Inbox, Truck, RefreshCcw, Settings2 } from "lucide-react"
import Link from "next/link"

export default function OperationsPage() {
  const operations = [
    {
      title: "Receipts",
      description: "Receive incoming stock from vendors.",
      icon: Inbox,
      href: "/operations/receipts",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Delivery Orders",
      description: "Pick and pack outgoing orders to customers.",
      icon: Truck,
      href: "/operations/deliveries",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Internal Transfers",
      description: "Move stock between different warehouse locations.",
      icon: RefreshCcw,
      href: "/operations/transfers",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Inventory Adjustments",
      description: "Correct physical stock mismatch with system counts.",
      icon: Settings2,
      href: "/operations/adjustments",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Operations</h1>
        <p className="text-muted-foreground">Manage your daily warehouse operations.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        {operations.map((op) => {
          const Icon = op.icon
          return (
            <Link key={op.title} href={op.href}>
              <Card className="hover:bg-muted/50 transition-colors cursor-pointer h-full">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className={`p-2 w-fit rounded-lg ${op.bgColor}`}>
                    <Icon className={`h-6 w-6 ${op.color}`} />
                  </div>
                  <div className="flex flex-col">
                    <CardTitle className="text-xl">{op.title}</CardTitle>
                    <CardDescription>{op.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
