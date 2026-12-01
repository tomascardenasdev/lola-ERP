import type { CashRegisterStatus } from "../../domain/cash-register";

export interface CashRegisterRepository {
  getStatus(): Promise<CashRegisterStatus>;
}
