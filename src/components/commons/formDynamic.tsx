import React, { useState, useMemo, useEffect } from "react";
import type { FormConfig, FieldConfig } from "../../constants/formsConfig";
import { Modal } from "./modal";

type FormData = Record<string, string | number | boolean>;

interface FormDynamicProps {
  config: FormConfig;
  onSubmit: (data: FormData) => void;
  onCancel?: () => void;
  initialData?: FormData;
  submitButtonText?: string;
  cancelButtonText?: string;
  // Props para modal
  isModal?: boolean;
  isOpen?: boolean;
  modalTitle?: string;
  modalSize?: "sm" | "md" | "lg" | "xl";
}

const FormDynamic: React.FC<FormDynamicProps> = ({
  config,
  onSubmit,
  onCancel,
  initialData = {},
  submitButtonText = "Submit",
  cancelButtonText = "Cancel",
  isModal = false,
  isOpen = true,
  modalTitle,
  modalSize = "md",
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Inicializar valores del formulario usando useMemo
  const initialFormData = useMemo(() => {
    const initialValues: FormData = {};
    config.fields.forEach((field) => {
      if (initialData[field.name] !== undefined) {
        initialValues[field.name] = initialData[field.name];
      } else if (field.defaultValue !== undefined) {
        initialValues[field.name] = field.defaultValue;
      } else {
        initialValues[field.name] = field.type === "toggle" ? false : "";
      }
    });
    return initialValues;
  }, [config, initialData]);

  const [formData, setFormData] = useState<FormData>(initialFormData);

  // Actualizar formData cuando initialData cambie o cuando se abra el modal
  useEffect(() => {
    if (isOpen) {
      setFormData(initialFormData);
      setErrors({});
    }
  }, [initialFormData, isOpen]);

  const handleChange = (name: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar error al cambiar el valor
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    config.fields.forEach((field) => {
      const value = formData[field.name];

      // Validación requerido
      if (field.required) {
        if (
          value === undefined ||
          value === null ||
          (typeof value === "string" && value.trim() === "")
        ) {
          newErrors[field.name] = `${field.label} is required`;
          return;
        }
      }

      // Validación personalizada
      if (field.validation && value !== undefined && value !== "") {
        const error = field.validation(value);
        if (error) {
          newErrors[field.name] = error;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const renderField = (field: FieldConfig) => {
    const value = formData[field.name] ?? "";
    const error = errors[field.name];

    switch (field.type) {
      case "text":
      case "number":
        return (
          <div key={field.name} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="relative">
              {field.type === "number" && field.label.includes("$") && (
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                  $
                </span>
              )}
              <input
                type={field.type}
                value={typeof value === "boolean" ? "" : value}
                onChange={(e) =>
                  handleChange(
                    field.name,
                    field.type === "number"
                      ? parseFloat(e.target.value) || 0
                      : e.target.value,
                  )
                }
                placeholder={field.placeholder}
                min={field.min}
                max={field.max}
                step={field.step}
                className={`w-full ${field.type === "number" && field.label.includes("$") ? "pl-8" : "pl-4"} pr-4 py-2.5 rounded-lg border ${
                  error
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-orange-500"
                } focus:outline-none focus:ring-2 transition-all`}
              />
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case "select":
        return (
          <div key={field.name} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <select
              value={typeof value === "boolean" ? "" : value}
              onChange={(e) => handleChange(field.name, e.target.value)}
              className={`w-full px-4 py-2.5 rounded-lg border ${
                error
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-orange-500"
              } focus:outline-none focus:ring-2 transition-all`}
            >
              <option value="">
                {field.placeholder || "Select an option"}
              </option>
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case "textarea":
        return (
          <div key={field.name} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              value={typeof value === "boolean" ? "" : value}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              rows={2}
              className={`w-full h-fit px-4 py-2.5 rounded-lg border ${
                error
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-orange-500"
              } focus:outline-none focus:ring-2 transition-all resize-none`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
        );

      case "button-group":
        return (
          <div key={field.name} className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="flex flex-wrap gap-2">
              {field.options?.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleChange(field.name, option.value)}
                  className={`px-4 py-2 rounded-lg border font-medium transition-all ${
                    value === option.value
                      ? "bg-orange-600 text-white border-orange-600 shadow-sm"
                      : "bg-white text-gray-700 border-gray-300 hover:border-orange-400 hover:bg-orange-50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>
        );

      case "toggle":
        return (
          <div
            key={field.name}
            className="mb-4 flex items-center justify-between"
          >
            <label className="block text-sm font-medium text-gray-700">
              {field.label}
            </label>
            <button
              type="button"
              onClick={() => handleChange(field.name, !value)}
              className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${
                value ? "bg-orange-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  value ? "translate-x-8" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {isModal ? (
        <Modal
          isOpen={isOpen}
          onClose={onCancel || (() => {})}
          title={modalTitle}
          size={modalSize}
          showCloseButton={!!onCancel}
          closeOnOverlayClick={true}
        >
          <form onSubmit={handleSubmit} className="space-y-2">
            {config.fields.map(renderField)}

            <div className="flex justify-end gap-3 pt-4">
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                >
                  {cancelButtonText}
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium transition-colors"
              >
                {submitButtonText}
              </button>
            </div>
          </form>
        </Modal>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2">
          {config.fields.map(renderField)}

          <div className="flex justify-end gap-3 pt-4">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
              >
                {cancelButtonText}
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-medium transition-colors"
            >
              {submitButtonText}
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default FormDynamic;
