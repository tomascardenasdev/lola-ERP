import { Search } from "lucide-react";
import { Input, type InputProps } from "../atoms/Input";

export type SearchInputProps = Omit<InputProps, "startAdornment" | "type">;

export function SearchInput(props: SearchInputProps) {
  return (
    <Input
      type="search"
      startAdornment={<Search aria-hidden="true" className="size-[1.125rem]" />}
      {...props}
    />
  );
}
