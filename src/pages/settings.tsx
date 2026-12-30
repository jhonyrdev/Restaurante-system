import { useState } from "react";
import { FaPencilAlt } from "react-icons/fa";
import { useCurrency } from "../contexts/currency";
import { useTables } from "../contexts/tables";

const Settings = () => {
  const [isEditingBusiness, setIsEditingBusiness] = useState(false);
  const [businessName, setBusinessName] = useState("Joe's Diner");
  const { currency, setCurrency } = useCurrency();
  const { tablesCount, setTablesCount } = useTables();
  const [isEditingTables, setIsEditingTables] = useState(false);

  const handleConfirmBusiness = () => {
    setIsEditingBusiness(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-1">
          Configuración
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Administra la información de tu negocio
        </p>
      </div>

      {/* Información del negocio */}
      <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Información del Negocio
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Nombre y moneda base
            </p>
          </div>
          {!isEditingBusiness && (
            <button
              onClick={() => setIsEditingBusiness(true)}
              className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Editar información del negocio"
              type="button"
            >
              <FaPencilAlt className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
            <p className="text-xs text-[var(--text-secondary)] mb-1">
              Nombre del negocio
            </p>
            <p className="font-semibold text-[var(--text-primary)]">
              {businessName}
            </p>
          </div>
          <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
            <p className="text-xs text-[var(--text-secondary)] mb-1">
              Moneda base
            </p>
            <p className="font-semibold text-[var(--text-primary)]">
              {currency}
            </p>
          </div>
        </div>

        {isEditingBusiness && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-[var(--text-primary)]">
                Business Name
              </label>
              <input
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 text-[var(--text-primary)]"
                type="text"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[var(--text-primary)]">
                Base Currency
              </label>
              <div className="mt-3 flex flex-wrap gap-3">
                {(["USD", "EUR", "PE"] as const).map((code) => (
                  <button
                    key={code}
                    onClick={() => setCurrency(code)}
                    type="button"
                    className={
                      currency === code
                        ? "px-4 py-2 rounded-lg border border-orange-600 text-orange-600 bg-orange-50"
                        : "px-4 py-2 rounded-lg border border-[var(--border-color)] text-[var(--text-primary)] bg-[var(--bg-secondary)]"
                    }
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleConfirmBusiness}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors shadow-md"
            >
              Confirmar
            </button>
          </div>
        )}
      </div>

      {/* Mesas */}
      <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Mesas
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Configura el número de mesas del restaurante
            </p>
          </div>
          {!isEditingTables && (
            <button
              onClick={() => setIsEditingTables(true)}
              className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              aria-label="Editar número de mesas"
              type="button"
            >
              <FaPencilAlt className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
          <p className="text-xs text-[var(--text-secondary)] mb-1">
            Número de mesas
          </p>
          <p className="font-semibold text-[var(--text-primary)]">
            {tablesCount}
          </p>
        </div>

        {isEditingTables && (
          <div className="space-y-3">
            <label className="text-sm font-semibold text-[var(--text-primary)]">
              Editar número de mesas
            </label>
            <input
              value={tablesCount}
              onChange={(e) => setTablesCount(Number(e.target.value))}
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 text-[var(--text-primary)]"
              type="number"
              min={1}
            />
            <button
              onClick={() => setIsEditingTables(false)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-colors shadow-md"
            >
              Confirmar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
