"use client";

import { useId, useState, type FormEvent } from "react";
import { Check, LayoutGrid, Scissors } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { Input } from "@/shared/ui/atoms/Input";
import { Select } from "@/shared/ui/atoms/Select";
import { Switch } from "@/shared/ui/atoms/Switch";
import { Field } from "@/shared/ui/molecules/Field";
import { Modal, ModalBody, ModalFooter, ModalForm } from "@/shared/ui/molecules/Modal";
import { MoneyInput } from "@/shared/ui/molecules/MoneyInput";
import { SegmentedControl } from "@/shared/ui/molecules/SegmentedControl";
import type { Category } from "../domain/category";
import type { NewProductInput, ProductType } from "../domain/product";

/**
 * UI-only format guard: digits with an optional comma decimal part ("1234,50").
 * TODO(backend): confirm the accepted money format and currency handling.
 */
const PRICE_PATTERN = "[0-9]+(,[0-9]{1,2})?";

function parsePrice(text: string): number {
  return Number(text.replace(",", "."));
}

export interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewProductInput) => Promise<void>;
  categories: Category[];
  /** Backend-generated code, displayed read-only. */
  code: string | undefined;
}

export function ProductFormModal({
  open,
  onClose,
  onSubmit,
  categories,
  code,
}: ProductFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nuevo producto / servicio"
      description="Completa los datos del nuevo item para incorporarlo al catalogo general"
    >
      <ProductForm onCancel={onClose} onSubmit={onSubmit} categories={categories} code={code} />
    </Modal>
  );
}

interface ProductFormProps {
  onCancel: () => void;
  onSubmit: (input: NewProductInput) => Promise<void>;
  categories: Category[];
  code: string | undefined;
}

function ProductForm({ onCancel, onSubmit, categories, code }: ProductFormProps) {
  const typeLabelId = useId();
  const statusLabelId = useId();
  const statusHintId = useId();
  const [type, setType] = useState<ProductType>("product");
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [active, setActive] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    try {
      await onSubmit({
        type,
        name,
        categoryId,
        price: parsePrice(price),
        status: active ? "active" : "inactive",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <ModalForm onSubmit={handleSubmit}>
      <ModalBody>
        <div className="flex flex-col gap-[0.4375rem]">
          <p id={typeLabelId} className="text-body font-medium uppercase text-muted">
            Tipo
          </p>
          <SegmentedControl
            aria-labelledby={typeLabelId}
            value={type}
            onValueChange={setType}
            options={[
              { value: "product", label: "Productos", icon: <LayoutGrid className="size-3.5" /> },
              { value: "service", label: "Servicio", icon: <Scissors className="size-3.5" /> },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[9.5rem_1fr]">
          <Field label="Código" hint="Auto">
            {(id) => <Input id={id} readOnly value={code ?? ""} />}
          </Field>
          <Field label="Nombre" required>
            {(id) => (
              <Input
                id={id}
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ej: Baño de crema o bálsamo protector"
              />
            )}
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[14.25rem_1fr]">
          <Field label="Categoria" required>
            {(id) => (
              <Select
                id={id}
                required
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                placeholder="Seleccionar categoría"
                options={categories.map((category) => ({
                  value: category.id,
                  label: category.name,
                }))}
              />
            )}
          </Field>
          <Field label="Precio" required>
            {(id) => (
              <MoneyInput
                id={id}
                required
                pattern={PRICE_PATTERN}
                value={price}
                onChange={(event) => setPrice(event.target.value)}
              />
            )}
          </Field>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-lg bg-surface px-[1.125rem] py-5">
          <div className="flex flex-col gap-1">
            <p id={statusLabelId} className="flex items-center gap-2 text-small font-semibold">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground" />
              {active ? "Estado: Activo" : "Estado: Inactivo"}
            </p>
            {/* Copy for the inactive state is not in the design. */}
            {active ? (
              <p id={statusHintId} className="text-small text-muted">
                Disponible inmediatamente para ventas.
              </p>
            ) : null}
          </div>
          <Switch
            checked={active}
            onCheckedChange={setActive}
            aria-labelledby={statusLabelId}
            aria-describedby={active ? statusHintId : undefined}
          />
        </div>
      </ModalBody>

      <ModalFooter note="Campos obligatorios">
        <Button variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isSaving} leftIcon={<Check className="size-4" />}>
          Guardar
        </Button>
      </ModalFooter>
    </ModalForm>
  );
}
