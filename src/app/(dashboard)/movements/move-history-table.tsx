"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Movement {
  id: string
  product_id: string
  quantity: number
  from_location: string | null
  to_location: string | null
  movement_type: 'receipt' | 'delivery' | 'transfer' | 'adjustment'
  created_at: string
}

const getMovementColor = (type: string) => {
  switch (type) {
    case 'receipt': return 'bg-blue-500/10 text-blue-500 border-blue-500/20'
    case 'delivery': return 'bg-green-500/10 text-green-500 border-green-500/20'
    case 'transfer': return 'bg-orange-500/10 text-orange-500 border-orange-500/20'
    case 'adjustment': return 'bg-purple-500/10 text-purple-500 border-purple-500/20'
    default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  }
}

export function MoveHistoryTable({ data }: { data: Movement[] }) {
  const [search, setSearch] = useState("")
  const [type, setType] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")

  const filteredData = data?.filter(move => {
    // Search match
    const searchMatch = !search || 
      move.product_id?.toLowerCase().includes(search.toLowerCase()) ||
      move.from_location?.toLowerCase().includes(search.toLowerCase()) ||
      move.to_location?.toLowerCase().includes(search.toLowerCase());

    // Type match
    const typeMatch = type === "all" || move.movement_type === type;
    
    // Date match
    let dateMatch = true;
    if (startDate || endDate) {
      const moveDate = new Date(move.created_at);
      // Strip time from moveDate for comparison
      const moveDateStr = moveDate.toISOString().split('T')[0];
      
      if (startDate && moveDateStr < startDate) dateMatch = false;
      if (endDate && moveDateStr > endDate) dateMatch = false;
    }

    return searchMatch && typeMatch && dateMatch;
  }) || [];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search product ID or location..." 
            className="pl-8" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <Select value={type} onValueChange={(val) => setType(val || "all")}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Movement Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="receipt">Receipts</SelectItem>
            <SelectItem value="delivery">Deliveries</SelectItem>
            <SelectItem value="transfer">Transfers</SelectItem>
            <SelectItem value="adjustment">Adjustments</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
          <Input 
            type="date" 
            value={startDate} 
            onChange={e => setStartDate(e.target.value)}
            className="w-auto"
          />
          <span className="text-muted-foreground text-sm">to</span>
          <Input 
            type="date" 
            value={endDate} 
            onChange={e => setEndDate(e.target.value)}
            className="w-auto"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Product ID</TableHead>
              <TableHead className="text-right">Qty</TableHead>
              <TableHead>From Location</TableHead>
              <TableHead>To Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
               <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground h-24">No movements found for these filters.</TableCell>
              </TableRow>
            ) : filteredData.map((move) => (
              <TableRow key={move.id}>
                <TableCell className="whitespace-nowrap">
                  {move.created_at.split('T')[0]}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`capitalize ${getMovementColor(move.movement_type)}`}>
                    {move.movement_type}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">
                   <span className="text-muted-foreground text-xs block">{move.product_id}</span>
                </TableCell>
                <TableCell className="text-right font-bold">
                  {move.quantity > 0 ? `+${move.quantity}` : move.quantity}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {move.from_location || '-'}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {move.to_location || '-'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
