import type { CashRegisterStatus } from "../domain/cash-register";
import type { CashRegisterRepository } from "../application/ports/cash-register-repository";

// TODO(backend): replace with HTTP adapter
export class InMemoryCashRegisterRepository implements CashRegisterRepository {
  async getStatus(): Promise<CashRegisterStatus> {
    return { isOpen: true };
  }
}
