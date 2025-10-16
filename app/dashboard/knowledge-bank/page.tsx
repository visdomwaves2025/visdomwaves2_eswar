'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BarChart } from "@/components/charts/BarChart";
import { kbTotals, timeSpent, barAcademics, barNonAcademics } from "@/data/knowledgeBankSummary";

export default function KnowledgeBankPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Knowledge Bank</h1>
      </div>

      {/* Progress Bars Section */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Overall</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kbTotals.overall.current.toLocaleString()}</div>
            <div className="text-sm text-gray-500">of {kbTotals.overall.max.toLocaleString()}</div>
            <Progress className="mt-2 h-2" value={(kbTotals.overall.current / kbTotals.overall.max) * 100} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Number of Academic Concepts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kbTotals.academicConcepts.current.toLocaleString()}</div>
            <div className="text-sm text-gray-500">of {kbTotals.academicConcepts.max.toLocaleString()}</div>
            <Progress className="mt-2 h-2 bg-blue-100" value={(kbTotals.academicConcepts.current / kbTotals.academicConcepts.max) * 100} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Number of Non-Academic Concepts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kbTotals.nonAcademicConcepts.current.toLocaleString()}</div>
            <div className="text-sm text-gray-500">of {kbTotals.nonAcademicConcepts.max.toLocaleString()}</div>
            <Progress className="mt-2 h-2 bg-purple-100" value={(kbTotals.nonAcademicConcepts.current / kbTotals.nonAcademicConcepts.max) * 100} />
          </CardContent>
        </Card>
      </div>

      {/* Time Spent Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {timeSpent.map((item) => (
          <Card key={item.title} className="relative overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-1 bg-purple-500"></div>
            <CardContent className="pt-6">
              <div className="text-sm font-medium text-gray-500">{item.title}</div>
              <div className="text-2xl font-bold">
                {item.value} <span className="text-sm font-normal text-gray-500">{item.unit}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Only Credits No Debits (Academics)</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart 
              data={barAcademics} 
              dataKey="value" 
              xAxisKey="name" 
              fill="#3b82f6"
              height={320}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Only Credits No Debits (Non Academics)</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart 
              data={barNonAcademics} 
              dataKey="value" 
              xAxisKey="name" 
              fill="#8b5cf6"
              height={320}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
