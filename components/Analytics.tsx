import Script from "next/script";

/** Carga analítica solo si está configurada en variables de entorno. */
export default function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const cabin = process.env.NEXT_PUBLIC_CABIN_ENABLED === "true";
  return (
    <>
      {cabin && <Script src="https://scripts.withcabin.com/hello.js" strategy="afterInteractive" />}
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
    </>
  );
}
