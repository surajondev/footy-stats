import React from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  TableHeader,
} from "../table";

const CustomTable = ({ header, data, onClick }: any) => {
  const renderData = (type: any, value: any, index: any) => {
    if (type === "rank") {
      return index + 1;
    } else {
      return value;
    }
  };

  return (
    <div>
      {/* @ts-ignore */}
      <Table classNameDiv="max-h-[calc(100vh-140px)] overflow-y-auto no-scrollbar">
        <TableHeader className="sticky -top-[1px] bg-gray-200 dark:bg-[#131B2E] ">
          <TableRow>
            {header?.map((item: any) => {
              return <TableHead key={item?.id}>{item?.name}</TableHead>;
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.map((stat: any, index: number) => (
            <TableRow
              key={stat?.id}
              className={`dark:bg-background ${typeof onClick === "function" && "cursor-pointer"}`}
              style={{ backgroundColor: stat?.bgColor }}
              onClick={() => onClick(stat)}
            >
              {header?.map((element: any) => {
                return (
                  <TableCell key={element?.id}>
                    {renderData(element?.type, stat?.[element?.id], index)}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default CustomTable;
