"use client";

import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import { useEffect, useState } from "react";

type WhatsAppInputProps = {
  locale: "en" | "fr";
};

type CountryOption = {
  code: string;
  name: string;
  callingCode: string;
};

export default function WhatsAppInput({ locale }: WhatsAppInputProps) {
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const isFrench = locale === "fr";

  useEffect(() => {
    const displayNames = new Intl.DisplayNames([locale], { type: "region" });
    const options = getCountries()
      .map((code) => ({
        code,
        name: displayNames.of(code) ?? code,
        callingCode: getCountryCallingCode(code)
      }))
      .sort((a, b) => a.name.localeCompare(b.name, locale));
    setCountries(options);
  }, [locale]);

  return (
    <div className="min-w-0">
      <label className="block text-sm font-medium">
        {isFrench ? "Numéro WhatsApp" : "WhatsApp Number"}{" "}
        <span className="text-red-600" aria-hidden="true">*</span>
      </label>
      <div className="mt-1 grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-2">
        <select
          name="whatsappCountryCode"
          aria-label={isFrench ? "Indicatif du pays" : "Country calling code"}
          required
          defaultValue=""
          className="min-w-0 w-full border rounded px-3 py-2"
        >
          <option value="">
            {isFrench ? "Choisir un pays" : "Select a country"}
          </option>
          {countries.map(({ code, name, callingCode }) => (
            <option key={code} value={`+${callingCode}`}>
              {name} (+{callingCode})
            </option>
          ))}
        </select>
        <input
          type="tel"
          name="whatsapp"
          inputMode="numeric"
          pattern="[0-9]{3,}"
          aria-label={isFrench ? "Numéro de téléphone" : "Phone number"}
          placeholder={isFrench ? "Numéro" : "Number"}
          onChange={(event) => {
            event.currentTarget.value = event.currentTarget.value.replace(
              /\D/g,
              ""
            );
          }}
          required
          className="min-w-0 w-full border rounded px-3 py-2"
        />
      </div>
    </div>
  );
}
