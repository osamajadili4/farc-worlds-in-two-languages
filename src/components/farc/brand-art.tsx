import { useId, type CSSProperties } from "react";

export function FarcWordmark() {
  const titleId = `farc-logo-${useId().replaceAll(":", "")}`;
  return (
    <span className="farc-wordmark" dir="ltr">
      <svg className="farc-wordmark-art" viewBox="0 0 310 112" role="img" aria-labelledby={titleId}>
        <title id={titleId}>FARC — DESIGNERS &amp; MORE</title>
        <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter">
          {/* F: segmented top and middle bars */}
          <path d="M8 13V88 M8 13H37 M49 13H78 M8 48H30 M42 48H68" />
          {/* A: open apex and no crossbar */}
          <path d="M88 88 117 16 M121 8 151 88" />
          {/* R: broken bowl and separated diagonal leg */}
          <path d="M164 13V38 M164 54V88 M164 13H190 Q213 13 213 31 Q213 49 190 49H164 M188 55 216 88" />
          {/* C: split at both terminals */}
          <path d="M291 22 Q279 13 266 13H255 Q231 13 231 37V65Q231 88 255 88H266Q279 88 291 79" />
        </g>
      </svg>
      <span className="farc-wordmark-caption">DESIGNERS &amp; MORE</span>
    </span>
  );
}

type BlueprintVariant = "elevation" | "plan" | "perspective";

export function BlueprintArt({ variant = "elevation", className = "" }: { variant?: BlueprintVariant; className?: string }) {
  const id = useId().replaceAll(":", "");
  const common = { vectorEffect: "non-scaling-stroke" as const };
  return (
    <svg className={`blueprint-art blueprint-${variant} ${className}`} viewBox="0 0 960 600" role="img" aria-label={`Architectural ${variant} study`}>
      <defs>
        <pattern id={`cad-grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth=".6" />
          <circle cx="0" cy="0" r="1" fill="currentColor" fillOpacity=".3" />
        </pattern>
        <pattern id={`cad-grid-major-${id}`} width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M120 0H0V120" fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth=".8" />
        </pattern>
      </defs>
      <rect width="960" height="600" fill={`url(#cad-grid-${id})`} />
      <rect width="960" height="600" fill={`url(#cad-grid-major-${id})`} />
      <g className="cad-guides" fill="none" stroke="currentColor" {...common}>
        <path d="M64 70V526M130 70V526M196 70V526M262 70V526M328 70V526M394 70V526M460 70V526M526 70V526M592 70V526M658 70V526M724 70V526M790 70V526M856 70V526" strokeOpacity=".18" strokeDasharray="3 8" />
        <path d="M72 112H888M72 178H888M72 244H888M72 310H888M72 376H888M72 442H888M72 508H888" strokeOpacity=".12" strokeDasharray="3 8" />
      </g>
      {variant === "elevation" && (
        <g className="cad-lines" fill="none" stroke="currentColor" strokeLinecap="square" strokeLinejoin="miter" {...common}>
          <path d="M150 423H811M182 423V308L293 230 390 278 495 191 623 268 743 220 812 282V423" />
          <path d="M182 308H293V423M293 230V308M390 278V423M495 191V423M623 268V423M743 220V423" />
          <path d="M206 326H268V398H206ZM316 326H366V398H316ZM421 320H470V423H421ZM531 224H595V260H531ZM653 293H718V423H653Z" />
          <path d="M145 423H820M170 438H795M202 453H763M231 468H732" strokeOpacity=".55" />
          <path d="M133 423V308M123 423H143M123 308H143M833 423V220M823 423H843M823 220H843" strokeDasharray="5 4" />
          <path d="M182 290H293M182 284V296M293 284V296M495 174H623M495 168V180M623 168V180" />
          <path d="M160 474H800M160 466V482M800 466V482" />
        </g>
      )}
      {variant === "plan" && (
        <g className="cad-lines" fill="none" stroke="currentColor" strokeLinecap="square" {...common}>
          <path d="M210 160H720V448H210Z M210 292H720M434 160V448M570 292V448" />
          <path d="M210 160H376V292H210M434 160H560V292H434M570 292H720V448H570" strokeWidth="2.4" />
          <path d="M254 160V224Q254 264 294 264M478 292V348Q478 388 518 388M656 292V350Q656 390 696 390" strokeDasharray="3 3" />
          <path d="M210 140V112M720 140V112M210 122H720M200 122H220M710 122H730" />
          <path d="M190 160H160M190 448H160M170 160V448M162 160H178M162 448H178" />
          <path d="M210 472H720M210 464V480M720 464V480" />
          <path d="M454 174H540V276H454ZM228 312H416V432H228Z" strokeOpacity=".55" />
        </g>
      )}
      {variant === "perspective" && (
        <g className="cad-lines" fill="none" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" {...common}>
          <path d="M184 394 465 211 783 338 493 508Z M184 394V246L465 91V211M465 91 783 219V338M184 246 492 367 783 219M493 508V367" />
          <path d="M228 369V273L278 298V337M307 326V240L361 263V305M532 343V240L582 260V365M626 380V276L689 252V350" />
          <path d="M465 91 465 211 493 367M184 246 493 367 783 219M278 298 307 326M582 260 626 276" strokeOpacity=".65" />
          <path d="M152 421 493 548 814 367M177 444 493 562 836 373" strokeDasharray="5 7" />
          <path d="M120 508H840M120 500V516M840 500V516" />
        </g>
      )}
      <g className="cad-annotations" fill="currentColor" fontFamily="Montserrat, sans-serif">
        <text x="76" y="58">FARC / DESIGN STUDY</text>
        <text x="78" y="550">A</text><text x="143" y="550">B</text><text x="208" y="550">C</text><text x="273" y="550">D</text><text x="338" y="550">E</text><text x="403" y="550">F</text><text x="468" y="550">G</text><text x="533" y="550">H</text><text x="598" y="550">J</text><text x="663" y="550">K</text><text x="728" y="550">L</text><text x="793" y="550">M</text><text x="858" y="550">N</text>
        <text x="746" y="90">SCALE 1:100</text>
        {variant === "plan" && <><text x="250" y="252">LIVING / 32 m²</text><text x="454" y="252">STUDY / 14 m²</text><text x="585" y="425">PRIVATE / 28 m²</text></>}
        {variant === "elevation" && <><text x="207" y="320">01</text><text x="536" y="216">02</text><text x="678" y="286">03</text></>}
        {variant === "perspective" && <text x="735" y="466">AXONOMETRIC / 01</text>}
      </g>
      <g className="cad-north" transform="translate(858 130)" fill="none" stroke="currentColor" {...common}>
        <path d="M0 28V-14M0-14  -8 3 0 -2 8 3Z" /><text x="-4" y="-24" fill="currentColor" stroke="none" fontSize="10">N</text>
      </g>
      <g className="cad-scale" fill="none" stroke="currentColor" {...common}>
        <path d="M752 518H862M752 512V524M807 512V524M862 512V524" /><path d="M752 518H807" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function BrandPattern({ className = "" }: { className?: string }) {
  const style = { "--pattern-opacity": 0.15 } as CSSProperties;
  return (
    <svg className={`brand-pattern ${className}`} style={style} viewBox="0 0 240 120" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M-30 28Q0 2 30 28T90 28T150 28T210 28T270 28M-30 50Q0 24 30 50T90 50T150 50T210 50T270 50" />
        <path d="M0 72 30 48 60 72 90 48 120 72 150 48 180 72 210 48 240 72M0 94 30 70 60 94 90 70 120 94 150 70 180 94 210 70 240 94" />
      </g>
    </svg>
  );
}
