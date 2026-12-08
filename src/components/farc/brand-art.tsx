import { useId, type CSSProperties } from "react";

type BlueprintVariant = "elevation" | "plan" | "perspective";

export function BlueprintArt({
  variant = "elevation",
  className = "",
}: {
  variant?: BlueprintVariant;
  className?: string;
}) {
  const id = useId().replaceAll(":", "");
  const common = { vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg
      className={`blueprint-art blueprint-${variant} ${className}`}
      viewBox="0 0 960 600"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`cad-grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M24 0H0V24"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".12"
            strokeWidth=".6"
          />
          <circle cx="0" cy="0" r="1" fill="currentColor" fillOpacity=".3" />
        </pattern>
        <pattern id={`cad-grid-major-${id}`} width="120" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M120 0H0V120"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".2"
            strokeWidth=".8"
          />
        </pattern>
      </defs>
      <rect width="960" height="600" fill={`url(#cad-grid-${id})`} />
      <rect width="960" height="600" fill={`url(#cad-grid-major-${id})`} />
      <g className="cad-guides" fill="none" stroke="currentColor" {...common}>
        <path
          d="M64 70V526M130 70V526M196 70V526M262 70V526M328 70V526M394 70V526M460 70V526M526 70V526M592 70V526M658 70V526M724 70V526M790 70V526M856 70V526"
          strokeOpacity=".18"
          strokeDasharray="3 8"
        />
        <path
          d="M72 112H888M72 178H888M72 244H888M72 310H888M72 376H888M72 442H888M72 508H888"
          strokeOpacity=".12"
          strokeDasharray="3 8"
        />
      </g>
      {variant === "elevation" && (
        <g
          className="cad-lines"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          strokeLinejoin="miter"
          {...common}
        >
          <path d="M150 423H811M182 423V308L293 230 390 278 495 191 623 268 743 220 812 282V423" />
          <path d="M182 308H293V423M293 230V308M390 278V423M495 191V423M623 268V423M743 220V423" />
          <path d="M206 326H268V398H206ZM316 326H366V398H316ZM421 320H470V423H421ZM531 224H595V260H531ZM653 293H718V423H653Z" />
          <path d="M145 423H820M170 438H795M202 453H763M231 468H732" strokeOpacity=".55" />
          <path
            d="M133 423V308M123 423H143M123 308H143M833 423V220M823 423H843M823 220H843"
            strokeDasharray="5 4"
          />
          <path d="M182 290H293M182 284V296M293 284V296M495 174H623M495 168V180M623 168V180" />
          <path d="M160 474H800M160 466V482M800 466V482" />
        </g>
      )}
      {variant === "plan" && (
        <g
          className="cad-lines"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          {...common}
        >
          <path d="M210 160H720V448H210Z M210 292H720M434 160V448M570 292V448" />
          <path
            d="M210 160H376V292H210M434 160H560V292H434M570 292H720V448H570"
            strokeWidth="2.4"
          />
          <path
            d="M254 160V224Q254 264 294 264M478 292V348Q478 388 518 388M656 292V350Q656 390 696 390"
            strokeDasharray="3 3"
          />
          <path d="M210 140V112M720 140V112M210 122H720M200 122H220M710 122H730" />
          <path d="M190 160H160M190 448H160M170 160V448M162 160H178M162 448H178" />
          <path d="M210 472H720M210 464V480M720 464V480" />
          <path d="M454 174H540V276H454ZM228 312H416V432H228Z" strokeOpacity=".55" />
        </g>
      )}
      {variant === "perspective" && (
        <g
          className="cad-lines"
          fill="none"
          stroke="currentColor"
          strokeLinecap="square"
          strokeLinejoin="round"
          {...common}
        >
          <path d="M184 394 465 211 783 338 493 508Z M184 394V246L465 91V211M465 91 783 219V338M184 246 492 367 783 219M493 508V367" />
          <path d="M228 369V273L278 298V337M307 326V240L361 263V305M532 343V240L582 260V365M626 380V276L689 252V350" />
          <path
            d="M465 91 465 211 493 367M184 246 493 367 783 219M278 298 307 326M582 260 626 276"
            strokeOpacity=".65"
          />
          <path d="M152 421 493 548 814 367M177 444 493 562 836 373" strokeDasharray="5 7" />
          <path d="M120 508H840M120 500V516M840 500V516" />
        </g>
      )}
      <g
        className="cad-north"
        transform="translate(858 130)"
        fill="none"
        stroke="currentColor"
        {...common}
      >
        <path d="M0 28V-14M0-14  -8 3 0 -2 8 3Z" />
      </g>
      <g className="cad-scale" fill="none" stroke="currentColor" {...common}>
        <path d="M752 518H862M752 512V524M807 512V524M862 512V524" />
        <path d="M752 518H807" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function BrandPattern({ className = "" }: { className?: string }) {
  const style = { "--pattern-opacity": 0.08 } as CSSProperties;
  return (
    <svg
      className={`brand-pattern ${className}`}
      style={style}
      viewBox="0 0 192 128"
      aria-hidden="true"
    >
      <defs>
        <pattern id="farc-c-mark-pattern" width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M32.15 64.3C16.29 64.37 2.43 52.76 0 36.82L11.63 36.77C13.78 46.31 22 52.96 32.05 53.1L32.15 64.3"
            fill="currentColor"
          />
          <path
            d="M32.15 0L32.1 11.15C22.92 11.21 14.88 17.14 11.93 25.87L0.22 25.89C3.45 10.78 16.74 0.01 32.15 0"
            fill="currentColor"
          />
        </pattern>
      </defs>
      <rect width="192" height="128" fill="url(#farc-c-mark-pattern)" />
    </svg>
  );
}
