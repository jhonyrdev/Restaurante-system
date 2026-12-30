// Tipos para la configuración de formularios dinámicos
export type FieldType =
  | "text"
  | "number"
  | "select"
  | "toggle"
  | "textarea"
  | "button-group";

export interface FieldOption {
  value: string | number;
  label: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string | number | boolean;
  options?: FieldOption[];
  min?: number;
  max?: number;
  step?: number;
  validation?: (value: unknown) => string | undefined;
}

export interface FormConfig {
  fields: FieldConfig[];
}

// Configuración del formulario de productos
export const PRODUCT_FORM_CONFIG: FormConfig = {
  fields: [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "e.g., Grilled Chicken",
      required: true,
      validation: (value: unknown) => {
        const strValue = value as string;
        if (!strValue || strValue.trim().length === 0) {
          return "Name is required";
        }
        if (strValue.trim().length < 3) {
          return "Name must be at least 3 characters";
        }
        return undefined;
      },
    },
    {
      name: "price",
      label: "Price ($)",
      type: "number",
      placeholder: "0.00",
      required: true,
      min: 0,
      step: 0.01,
      defaultValue: 0,
      validation: (value: unknown) => {
        const numValue = value as number;
        if (numValue === undefined || numValue === null) {
          return "Price is required";
        }
        if (numValue < 0) {
          return "Price must be positive";
        }
        return undefined;
      },
    },
    {
      name: "category",
      label: "Category",
      type: "select",
      placeholder: "e.g., Main Course",
      required: true,
      options: [
        { value: "Main Course", label: "Main Course" },
        { value: "Starters", label: "Starters" },
        { value: "Beverages", label: "Beverages" },
        { value: "Desserts", label: "Desserts" },
      ] as FieldOption[],
      validation: (value: unknown) => {
        if (!value) {
          return "Category is required";
        }
        return undefined;
      },
    },
  ],
};

// Configuración del formulario de edición de productos (incluye campo Available)
export const PRODUCT_EDIT_FORM_CONFIG: FormConfig = {
  fields: [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "e.g., Grilled Chicken",
      required: true,
      validation: (value: unknown) => {
        const strValue = value as string;
        if (!strValue || strValue.trim().length === 0) {
          return "Name is required";
        }
        if (strValue.trim().length < 3) {
          return "Name must be at least 3 characters";
        }
        return undefined;
      },
    },
    {
      name: "price",
      label: "Price ($)",
      type: "number",
      placeholder: "0.00",
      required: true,
      min: 0,
      step: 0.01,
      defaultValue: 0,
      validation: (value: unknown) => {
        const numValue = value as number;
        if (numValue === undefined || numValue === null) {
          return "Price is required";
        }
        if (numValue < 0) {
          return "Price must be positive";
        }
        return undefined;
      },
    },
    {
      name: "category",
      label: "Category",
      type: "select",
      placeholder: "e.g., Main Course",
      required: true,
      options: [
        { value: "Main Course", label: "Main Course" },
        { value: "Starters", label: "Starters" },
        { value: "Beverages", label: "Beverages" },
        { value: "Desserts", label: "Desserts" },
      ] as FieldOption[],
      validation: (value: unknown) => {
        if (!value) {
          return "Category is required";
        }
        return undefined;
      },
    },
    {
      name: "enabled",
      label: "Available",
      type: "toggle",
      defaultValue: true,
      required: false,
    },
  ],
};

// Configuración del formulario de gastos
export const EXPENSE_FORM_CONFIG: FormConfig = {
  fields: [
    {
      name: "category",
      label: "Category",
      type: "select",
      placeholder: "Select a category",
      required: true,
      options: [
        { value: "Food Supplies", label: "Food Supplies" },
        { value: "Beverages", label: "Beverages" },
        { value: "Utilities", label: "Utilities" },
        { value: "Staff", label: "Staff" },
        { value: "Maintenance", label: "Maintenance" },
        { value: "Marketing", label: "Marketing" },
        { value: "Other", label: "Other" },
      ] as FieldOption[],
      validation: (value: unknown) => {
        if (!value) {
          return "Category is required";
        }
        return undefined;
      },
    },
    {
      name: "amount",
      label: "Amount ($)",
      type: "number",
      placeholder: "0.00",
      required: true,
      min: 0,
      step: 0.01,
      defaultValue: 0,
      validation: (value: unknown) => {
        const numValue = value as number;
        if (numValue === undefined || numValue === null) {
          return "Amount is required";
        }
        if (numValue <= 0) {
          return "Amount must be greater than 0";
        }
        return undefined;
      },
    },
    {
      name: "description",
      label: "Description (optional)",
      type: "textarea",
      placeholder: "e.g., Weekly produce order",
      required: false,
    },
  ],
};
