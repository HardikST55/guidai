"use client";

import {
  Brain,
  BriefcaseIcon,
  LineChart,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import React from "react";
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

const DashboardView = ({ insight }) => {
  const salaryData = insight.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,
  }));

  const getDemandLevelColor = (level) => {
    switch (level.toLowerCase()) {
      case "high":
        return { bgColor: "bg-green-500", textColor: "text-green-500" };
      case "medium":
        return { bgColor: "bg-yellow-500", textColor: "text-yellow-500" };
      case "low":
        return { bgColor: "bg-red-500", textColor: "text-red-500" };
      default:
        return { bgColor: "bg-gray-500", textColor: "text-gray-500" };
    }
  };

  const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-green-500" };
      case "neutral":
        return { icon: LineChart, color: "text-yellow-500" };
      case "negative":
        return { icon: TrendingDown, color: "text-red-500" };
      default:
        return { icon: LineChart, color: "text-gray-500" };
    }
  };

  const demandLevelTextColor = getDemandLevelColor(
    insight.demandLevel,
  ).textColor;
  const demandLevelBgColor = getDemandLevelColor(insight.demandLevel).bgColor;

  const OutlookIcon = getMarketOutlookInfo(insight.marketOutlook).icon;
  const outlookColor = getMarketOutlookInfo(insight.marketOutlook).color;

  const lastUpdatedDate = format(new Date(insight.lastUpdated), "dd/MM/yyyy");
  const nextUpdateDistance = formatDistanceToNow(new Date(insight.nextUpdate), {
    addSuffix: true,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Badge variant="outline">Last Updated: {lastUpdatedDate}</Badge>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4`}>
        <Card>
          <CardHeader
            className={`flex flex-row items-center justify-between space-y-0 pb-2`}
          >
            <CardTitle className={`text-sm font-bold`}>
              Market Outlook
            </CardTitle>
            <OutlookIcon className={`h-4 w-4 ${outlookColor}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${outlookColor}`}>
              {insight.marketOutlook}
            </div>
            <p className={`text-xs text-muted-foreground`}>
              Next Update {nextUpdateDistance}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            className={`flex flex-row items-center justify-between space-y-0 pb-2`}
          >
            <CardTitle className={`text-sm font-bold`}>
              Industry Growth
            </CardTitle>
            <TrendingUp className={`h-4 w-4 text-muted-foreground`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold`}>
              {insight.growthRate.toFixed(1)}%
            </div>
            <Progress value={insight.growthRate} className={`mt-2`} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            className={`flex flex-row items-center justify-between space-y-0 pb-2`}
          >
            <CardTitle className={`text-sm font-bold`}>Demand Level</CardTitle>
            <BriefcaseIcon className={`h-4 w-4 text-muted-foreground`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${demandLevelTextColor}`}>
              {insight.demandLevel}
            </div>
            <div
              className={`h-2 w-full rounded-full mt-2 ${demandLevelBgColor}`}
            ></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            className={`flex flex-row items-center justify-between space-y-0 pb-2`}
          >
            <CardTitle className={`text-sm font-bold`}>Top Skills</CardTitle>
            <Brain className={`h-4 w-4 text-muted-foreground`} />
          </CardHeader>
          <CardContent>
            <div className={`flex flex-wrap gap-1`}>
              {insight.topSkills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Salary Ranges by Roles</CardTitle>
          <CardDescription>
            Displaying minimum, maximum, and median salary (in thousands).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className={`h-100`}>
            <BarChart
              style={{
                width: "100%",
                maxWidth: "700px",
                maxHeight: "70vh",
                aspectRatio: 1.618,
              }}
              responsive
              data={salaryData}
              margin={{
                top: 5,
                right: 0,
                left: 0,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis width="auto" />
              <Tooltip />
              <Bar
                dataKey="pv"
                fill="#8884d8"
                activeBar={{ fill: "pink", stroke: "blue" }}
                radius={[10, 10, 0, 0]}
              />
              <Bar
                dataKey="uv"
                fill="#82ca9d"
                activeBar={{ fill: "gold", stroke: "purple" }}
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardView;
