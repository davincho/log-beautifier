"use client";

import * as React from "react";

import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

const Button = React.forwardRef<
  HTMLButtonElement,
  {
    children: React.ReactNode;
  } & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ children, ...props }, ref) => {
  return (
    <button
      {...props}
      ref={ref}
      className="inline-flex h-[42px] min-w-10 shrink-0 items-center justify-center rounded-[4px] bg-white p-2 text-base leading-6 text-[#312e81] shadow-[inset_0_0_0_1px_#d1d5db,0_1px_2px_0_rgb(0_0_0/0.05)] hover:bg-[#c7d2fe]"
    >
      {children}
    </button>
  );
});

Button.displayName = "ToolbarButton";

const Toolbar = ({
  onScrollToBottom,
  onScrollToTop,
  onScrollToBug,
  onSearch,
}: {
  onSearch: (searchTerm: string) => void;
  onScrollToTop: () => void;
  onScrollToBottom: () => void;
  onScrollToBug: () => void;
}) => {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();

        const target = event.target as typeof event.target & {
          searchTerm: { value: string };
        };

        const searchTerm = target.searchTerm.value;

        onSearch(searchTerm);
      }}
    >
      <div className="flex flex-row flex-wrap items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              aria-label="Scroll to top"
              onClick={onScrollToTop}
            >
              <ArrowUpIcon className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Scroll to top</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              aria-label="Scroll to bottom"
              onClick={onScrollToBottom}
            >
              <ArrowDownIcon className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Scroll to bottom</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              type="button"
              aria-label="Scroll to next error"
              onClick={onScrollToBug}
            >
              <span aria-hidden="true">🐛</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Scroll to next error</TooltipContent>
        </Tooltip>
        <input
          className="h-[42px] min-w-0 flex-1 rounded-[4px] border border-[#e2e8f0] bg-transparent p-2 text-base leading-6 text-white placeholder:text-[#6b7280]"
          color="white"
          name="searchTerm"
          placeholder="Search logs"
        />
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
};

export default Toolbar;
