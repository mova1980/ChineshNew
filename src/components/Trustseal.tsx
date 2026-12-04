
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

  const openCertificate = () => {
    window.open(
      "https://e-rasaneh.ir/Certificate/101131",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      id="div_eRasanehTrustseal_101131"
      className="flex items-center justify-center min-h-[90px] cursor-pointer"
      role="link"
      tabIndex={0}
      aria-label="مشاهده مجوز رسمی اعتماد رسانه چینش"
      onClick={openCertificate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openCertificate();
        }
      }}
    />
  );
}
