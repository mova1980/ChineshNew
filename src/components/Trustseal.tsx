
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
    if (typeof window.eRasaneh_Trustseal !== "function") {
      console.error("eRasaneh Trustseal script is not loaded.");
      return;
    }

    window.eRasaneh_Trustseal(101131, true);
  }, []);

  return (
    <div
      id="div_eRasanehTrustseal_101131"
      className="flex items-center justify-center min-h-[90px]"
    />
  );
}
