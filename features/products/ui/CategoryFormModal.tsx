"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/shared/ui/atoms/Button";
import { Input } from "@/shared/ui/atoms/Input";
import { Field } from "@/shared/ui/molecules/Field";
import { Modal, ModalBody, ModalFooter, ModalForm } from "@/shared/ui/molecules/Modal";
import type { NewCategoryInput } from "../domain/category";

export interface CategoryFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewCategoryInput) => Promise<void>;
}

export function CategoryFormModal({ open, onClose, onSubmit }: CategoryFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nueva categoría"
      description="Completa los datos de la categoria que deseas añadir a la lista."
    >
      <CategoryForm onCancel={onClose} onSubmit={onSubmit} />
    </Modal>
  );
}

function CategoryForm({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (input: NewCategoryInput) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    try {
      await onSubmit({ name });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <ModalForm onSubmit={handleSubmit}>
      <ModalBody className="[@media(min-height:40rem)]:min-h-[21.25rem]">
        <Field label="Nombre" required>
          {(id) => (
            <Input
              id={id}
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nombre de la categoría"
            />
          )}
        </Field>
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
