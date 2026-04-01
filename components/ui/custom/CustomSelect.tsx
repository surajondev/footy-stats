import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "../dropdown-menu";
import { Check } from "lucide-react";

const CustomSelect = ({ list, selected, onSelect, trigger }: any) => {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={() => setOpen(!open)}>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent className="max-h-[300px] min-w-[150px] no-scrollbar z-200">
        {list?.map((item: any) => {
          return (
            <div
              key={item?.id}
              className="flex justify-between items-center cursor-pointer"
            >
              <DropdownMenuLabel
                onClick={() => {
                  onSelect(item?.id);
                  setOpen(!open);
                }}
                className="text-sm font-inter"
              >
                {item?.name}
              </DropdownMenuLabel>
              {selected === item?.id && <Check className="size-4 mr-2" />}
            </div>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default CustomSelect;
