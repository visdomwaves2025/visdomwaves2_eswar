"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { dashboardData } from "@/data/dashboard-data"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

export function DashboardContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </div>

      {/* Assessment Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Assessments</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dashboardData.assessments.map((assessment, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{assessment.subject}</TableCell>
                  <TableCell>
                    {assessment.score}/{assessment.maxScore}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={(assessment.score / assessment.maxScore) * 100} className="w-20" />
                      <span className="text-sm text-gray-600">
                        {Math.round((assessment.score / assessment.maxScore) * 100)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{assessment.date}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{assessment.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Number of Iterations Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Number of Iterations</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData.iterations}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="attempts" fill="#1A73E8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Your Rank Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Your Rank Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dashboardData.rankData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="rank" stroke="#34A853" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
