
import { useEffect } from "react";

declare global {
  interface Window {
    eRasaneh_Trustseal?: (
      iCode: number,
      iShowImage: boolean
    ) => void;
  }
}

export default function Trustseal() {
  useEffect(() => {
    if (typeof window.eRasaneh_Trustseal === "function") {
      window.eRasaneh_Trustseal(101131, true);
    } else {
      console.error("eRasaneh Trustseal script is not loaded.");
    }
  }, []);

  return (
    <div className="relative flex items-center justify-center min-h-[90px]">
      <div
        id="div_eRasanehTrustseal_101131"
        className="flex items-center justify-center pointer-events-none"
      />

      <a
        href="https://e-rasaneh.ir/Certificate/101131"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="مشاهده مجوز رسمی چینش"
        title="مشاهده مجوز رسمی چینش"
        className="absolute inset-0 z-50 cursor-pointer"
      />
    </div>
  );
}
