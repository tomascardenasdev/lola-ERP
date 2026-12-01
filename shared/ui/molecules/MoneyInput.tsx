import { Input, type InputProps } from "../atoms/Input";

export interface MoneyInputProps
  extends Omit<InputProps, "startAdornment" | "endAdornment" | "type" | "inputMode"> {
  currency?: string;
}

/** Amount input with a "$" prefix and a currency suffix. The value stays a string. */
export function MoneyInput({ currency = "ARS", placeholder = "0,00", ...rest }: MoneyInputProps) {
  return (
    <Input
      type="text"
      inputMode="decimal"
      startAdornment="$"
      endAdornment={currency}
      placeholder={placeholder}
      {...rest}
    />
  );
}
