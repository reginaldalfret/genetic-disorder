"use client"
/**
 * @fileoverview Overview charts visualizing genetic disorder categories and distributions.
 */

import { disorders } from "@/data/disorders"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = Object.values(
  disorders.reduce<Record<string, number>>((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + 1
    return acc
  }, {}),
).map((_, i) => null)

const chartData = Object.entries(
  disorders.reduce<Record<string, number>>((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + 1
    return acc
  }, {}),
).map(([name, value]) => ({ name, value }))

export function ChartsOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Disorders by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ left: 8, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {chartData.map((d) => (
            <span key={d.name} className="rounded bg-blue-50 px-2 py-1 text-xs text-blue-700">
              {d.name}: {d.value}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
