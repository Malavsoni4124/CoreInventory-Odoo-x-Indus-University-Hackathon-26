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
import { AlertTriangle, Search, Edit2, Trash2 } from "lucide-react"

interface Product {
  id: string
  name: string
  sku: string
  category: string
  unit: string
  reorder_level: number
  current_stock?: number
  created_at: string
}

export function ProductTable({ data }: { data: Product[] }) {
  const [search, setSearch] = useState("")

  if (!data?.length) {
    return <div className="text-center p-4 text-muted-foreground">No products found. Add one to get started.</div>
  }

  const filteredData = data.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, SKU, or category..." 
            className="pl-8" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-card/80 hover:bg-card/80 border-b border-border/50">
              <TableHead className="font-semibold text-foreground py-4">Product Name</TableHead>
              <TableHead className="font-semibold text-foreground">SKU</TableHead>
              <TableHead className="font-semibold text-foreground">Category</TableHead>
              <TableHead className="font-semibold text-foreground">UoM</TableHead>
              <TableHead className="font-semibold text-foreground text-right">Reorder Level</TableHead>
              <TableHead className="font-semibold text-foreground text-right">Stock</TableHead>
              <TableHead className="font-semibold text-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground h-32">
                  No matching products found.
                </TableCell>
              </TableRow>
            ) : filteredData.map((product) => {
              const stock = product.current_stock ?? 0;
              const isLowStock = stock <= product.reorder_level;
              
              return (
                <TableRow 
                  key={product.id} 
                  className="hover:bg-accent/40 transition-colors border-b border-border/50"
                >
                  <TableCell className="font-medium py-3">
                    <span className="truncate max-w-[200px] block">{product.name}</span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{product.sku}</TableCell>
                  <TableCell>
                    {product.category ? (
                       <Badge variant="secondary" className="bg-secondary/40 text-secondary-foreground hover:bg-secondary/60 transition-colors font-normal">
                         {product.category}
                       </Badge>
                    ) : (
                      <span className="text-muted-foreground/50 text-sm">--</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{product.unit || '--'}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{product.reorder_level}</TableCell>
                  <TableCell className={`text-right font-semibold ${isLowStock ? 'text-warning' : 'text-foreground'}`}>
                    <div className="flex items-center justify-end gap-1.5">
                      {isLowStock && (
                        <div title="Low Stock" className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-warning flex-shrink-0" />
                        </div>
                      )}
                      <span>{stock}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* We simulate actions for now */}
                      <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors" title="Edit">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors" title="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
