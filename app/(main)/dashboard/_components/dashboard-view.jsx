"use client";

import {
  Brain,
  BriefcaseIcon,
  LineChart,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import React, { useMemo } from "react";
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
  const salaryData = useMemo(() => {
    return insight.salaryRanges
      .map((range) => ({
        name: range.role,
        min: range.min / 1000,
        max: range.max / 1000,
        median: range.median / 1000,
      }))
      .sort((a, b) => {
        if (b.max !== a.max) {
          return b.max - a.max;
        }
        return b.min - a.min;
      });
  }, [insight.salaryRanges]);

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
                height: "100%",
              }}
              responsive
              data={salaryData}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis width="auto" />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div
                        className={`bg-background border rounded-lg p-2 shadow-md`}
                      >
                        <p className={`font-medium`}>{label}</p>
                        {payload.map((item) => (
                          <p key={item.name} className={`text-sm`}>
                            {item.name}: ${item.value}K
                          </p>
                        ))}
                      </div>
                    );
                  }

                  return null;
                }}
              />

              <Bar dataKey={`min`} fill={`#fb923c`} name={`Min Salary (K)`} />
              <Bar dataKey={`max`} fill={`#60a5fa`} name={`Max Salary (K)`} />
              <Bar
                dataKey={`median`}
                fill={`#e5e7eb`}
                name={`Median Salary (K)`}
              />
            </BarChart>
          </div>
        </CardContent>
      </Card>

      <div className={`grid grid-cols-1 md:grid-cols-2 gap-4`}>
        <Card>
          <CardHeader>
            <CardTitle>Key Industry Trends</CardTitle>
            <CardDescription>
              Current trends shaping the industry.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className={`space-y-4`}>
              {insight.keyTrends.map((trend, index) => (
                <li key={index} className={`flex items-start space-x-2`}>
                  <div className={`h-2 w-2 mt-2 rounded-full bg-primary`} />
                  <span>{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommended Skills</CardTitle>
            <CardDescription>Skills to consider developing.</CardDescription>
          </CardHeader>
          <CardContent>

            {/* Use this for flex-wrap in recommended skills */}

            <div className={`flex flex-wrap gap-2`}>
              {insight.recommendedSkills.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>

            {/* Use this for list view in recommended skills */}

            {/* <ul className={`space-y-4`}>
              {insight.recommendedSkills.map((skill) => (
                <li key={skill} className={`flex items-start space-x-2`}>
                  <div className={`h-2 w-2 mt-2 rounded-full bg-primary`} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul> */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;
