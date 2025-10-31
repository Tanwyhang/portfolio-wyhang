'use client';

import React, { useState, useEffect } from 'react';
import HeatMap from '@uiw/react-heat-map';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";



interface CommitHeatMapProps {

  commitData: Array<{ date: string; message: string }>;

}



export function CommitHeatMap({ commitData }: CommitHeatMapProps) {

  const transformedData = commitData.reduce((acc: { date: string; count: number }[], commit) => {

    const date = new Date(commit.date);

    const formattedDate = `${date.getFullYear()}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getDate().toString().padStart(2, '0')}`;



    const existingEntry = acc.find(entry => entry.date === formattedDate);

    if (existingEntry) {

      existingEntry.count++;

    } else {

      acc.push({ date: formattedDate, count: 1 });

    }

    return acc;

  }, []);



  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const today = new Date();
  const dynamicStartDate = isMobile
    ? new Date(today.getFullYear(), today.getMonth() - 3, today.getDate())
    : new Date(today.getFullYear(), today.getMonth() - 9, today.getDate());

  const endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  

  return (

    <TooltipProvider>

      <HeatMap

        value={transformedData}

        weekLabels={['', '一', '', '三', '', '五', '']}
        startDate={dynamicStartDate}
        endDate={endDate}
        rectSize={14}
        width={"100%"}
        
        space={5}
        legendCellSize={0}
        panelColors={['oklch(0.27 0.00 0)', 'oklch(0.37 0.00 0)', 'oklch(0.44 0.00 0)', 'oklch(0.56 0.00 0)', 'oklch(0.9 0.00 0)'].reverse()}
        rectRender={(props: React.SVGProps<SVGRectElement>, data: { date: string; count: number }) => {
          return (
            <Tooltip>
              <TooltipTrigger asChild>
                <rect
                  {...props}
                  rx={3}
                  ry={3}
                />
              </TooltipTrigger>
              <TooltipContent>
                {`${data.date}: ${data.count || 0} commits`}
              </TooltipContent>
            </Tooltip>
          );
        }}

      />

    </TooltipProvider>

  );

}
