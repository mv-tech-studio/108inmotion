"use client";

import { StudioLink } from "./studio-link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PACKAGES, type PackageName } from "@/lib/studio-content";
import { useSiteControl } from "@/context/site-control";

import {
  PACKAGE_CURRENCIES,
  PACKAGE_RATES_URL,
  PACKAGE_RATE_SNAPSHOT,
  packageEstimate,
  readPackageRates,
  type PackageCurrency,
  type PackageRates,
} from "@/lib/package-pricing";

type Package = (typeof PACKAGES)[number];
const drivers = [
  ["Pages & story", "Content and website depth"],
  ["Search & conversations", "Content scope and query system"],
  ["Your custom product", "Features, roles and integrations"],
  ["Connected workflows", "Tools, handoffs and automation depth"],
];

function MetalCard({
  pack,
  index,
  onChoose,
  motionOff,
  currency,
  rates,
}: {
  currency: PackageCurrency;
  rates: PackageRates;
  pack: Package;
  index: number;
  onChoose: (name: PackageName) => void;
  motionOff: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focusBack, setFocusBack] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const flipped = hovered || pinned || focusBack;
  const id = `package-${pack.name.toLowerCase()}`;
  const { publication } = useSiteControl();
  const campaign = publication.campaign;
  const discount = campaign?.discounts[pack.name] ?? 0;
  const estimate = packageEstimate(pack.name, currency, rates, { base: publication.prices[pack.name], discount });
  const open = () => {
    setPinned(true);
    requestAnimationFrame(() =>
      backButton.current?.focus({ preventScroll: true }),
    );
  };
  const close = () => {
    setPinned(false);
    setHovered(false);
    setFocusBack(false);
    requestAnimationFrame(() =>
      frontButton.current?.focus({ preventScroll: true }),
    );
  };
  return (
    <article
      className={`package-card metal-package package-${pack.name.toLowerCase()}${flipped ? " metal-turned" : ""}${motionOff ? " metal-still" : ""}`}
      aria-labelledby={`${id}-name`}
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          matchMedia("(hover: hover) and (pointer: fine)").matches
        )
          setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          (event.target as HTMLElement).closest("a, button, input, select, textarea") ||
          !matchMedia("(hover: none), (pointer: coarse)").matches ||
          window.getSelection()?.toString()
        )
          return;

        if (flipped) close();
        else open();
      }}
      onFocusCapture={(event) =>
        setFocusBack(
          !!(event.target as HTMLElement).closest('[data-metal-face="back"]'),
        )
      }
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node))
          setFocusBack(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && flipped) {
          event.preventDefault();
          close();
        }
      }}
    >
      <div className="metal-package-rotor">
        <div
          className="metal-face metal-front"
          data-metal-face="front"
          aria-hidden={flipped}
          inert={flipped}
        >
          <div className="metal-sheen" aria-hidden="true" />
          <div className="metal-card-top">
            <span>108 / IN MOTION</span>
            <span>COLLECTION 0{index + 1}</span>
          </div>
          {discount > 0 && <span className="metal-sale-badge">{campaign?.title} · {discount}% off</span>}
          <div className={`metal-emblem emblem-${index}`} aria-hidden="true">
            <div className="metal-emblem-ring" />
            <div className="metal-emblem-core">
              <i />
              <i />
              <i />
              <i />
            </div>
            <span>0{index + 1}</span>
          </div>
          <div className="metal-package-title">
            <span>THE {pack.name.toUpperCase()} EDITION</span>
            <h3 id={`${id}-name`}>{pack.name}</h3>
            <p>{pack.label}</p>
          </div>
          <p className="metal-package-scope">{pack.scope}</p>
          <ul className="metal-inclusions">
            {pack.includes.map((item) => (
              <li key={item}>
                <Check size={12} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            ref={frontButton}
            type="button"
            className="metal-turn-button"
            aria-label={`Explore the investment: ${pack.name} estimated cost`}
            aria-expanded={flipped}
            aria-controls={`${id}-estimate`}
            onClick={open}
          >
            <span>Explore the investment</span>
            <RotateCcw size={15} aria-hidden="true" />
          </button>
          <span className="metal-hover-hint" aria-hidden="true">
            <span className="metal-mouse-hint">HOVER TO TURN</span>
            <span className="metal-touch-hint">TAP TO TURN</span>
            <i /> MADE TO GROW WITH YOU
          </span>
        </div>
        <div
          className="metal-face metal-back"
          data-metal-face="back"
          id={`${id}-estimate`}
          role="region"
          aria-label={`${pack.name} estimated cost`}
          aria-hidden={!flipped}
          inert={!flipped}
        >
          <div className="metal-sheen" aria-hidden="true" />
          <div className="metal-card-top">
            <span>{pack.name.toUpperCase()} / THE INVESTMENT</span>
            <Sparkles size={13} aria-hidden="true" />
          </div>
          <div className="metal-back-mark" aria-hidden="true">
            0{index + 1}
          </div>
          <span className="metal-estimate-kicker">
            {currency} / ESTIMATED PROJECT COST
          </span>
          <div
            className="metal-estimate"
            aria-live={flipped ? "polite" : "off"}
            aria-atomic="true"
          >
            {discount > 0 && <p className="metal-original-price">Before offer: <s>{estimate.originalMin} — {estimate.originalMax}</s></p>}
            <strong
              className="metal-estimate-range"
              aria-label={`${estimate.min} to ${estimate.max}`}
            >
              <span>{estimate.min}</span>
              <span>
                <i aria-hidden="true">—</i> {estimate.max}
              </span>
            </strong>
            <span>{estimate.note}</span>
            {discount > 0 && <span>{campaign?.title} · {discount}% reduction · Final scope confirmed in your proposal.</span>}
          </div>
          <p className="metal-back-description">{pack.description}</p>
          <div className="metal-cost-scope">
            <span>WHAT SHAPES YOUR ESTIMATE</span>
            <strong>{drivers[index][0]}</strong>
            <p>{drivers[index][1]}</p>
          </div>
          <p className="metal-cost-note">
            The final quote follows an agreed scope. Hosting, ongoing work and
            third-party fees are scoped separately.
          </p>
          <StudioLink
            className="metal-discuss"
            href="#contact"
            onClick={() => onChoose(pack.name)}
            aria-label={`Discuss ${pack.name} package`}
          >
            Discuss {pack.name}
            <ArrowUpRight size={17} aria-hidden="true" />
          </StudioLink>
          <button
            ref={backButton}
            type="button"
            className="metal-return"
            aria-label={`Back to the details: ${pack.name} package`}
            onClick={close}
          >
            <RotateCcw size={12} aria-hidden="true" /> Back to the details
          </button>
        </div>
      </div>
    </article>
  );
}

export function MetallicPackages({
  onChoose,
  motionOff,
  currency,
  onCurrencyChange,
}: {
  onChoose: (name: PackageName) => void;
  motionOff: boolean;
  currency: PackageCurrency;
  onCurrencyChange: (currency: PackageCurrency) => void;
}) {
  const [rates, setRates] = useState(PACKAGE_RATE_SNAPSHOT);
  const international = currency !== "INR";
  useEffect(() => {
    if (!international) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    fetch(PACKAGE_RATES_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Reference rates unavailable");
        return response.json();
      })
      .then((data) => setRates(readPackageRates(data)))
      .catch(() => {
        /* Keep the dated reference estimates if the refresh fails. */
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [international]);
  const date = rates[currency].date;
  return (
    <>
      <div className="package-pricing-toolbar">
        <div
          className="package-pricing-context"
          aria-live="polite"
          aria-atomic="true"
        >
          <span>
            {international ? "INTERNATIONAL PROJECTS" : "BUILT FOR INDIA"}
          </span>
          <p>
            {international
              ? `International estimates in ${currency}.`
              : "A thoughtful beginning, priced in rupees."}
          </p>
          {international && (
            <small>
              Approximate conversion · Rates dated{" "}
              <time dateTime={date}>
                {new Intl.DateTimeFormat("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                }).format(new Date(`${date}T00:00:00Z`))}
              </time>
            </small>
          )}
        </div>
        <label className="package-currency-control" htmlFor="package-currency">
          <span>
            <Globe2 size={14} aria-hidden="true" /> PRICING CURRENCY
          </span>
          <div>
            <select
              id="package-currency"
              value={currency}
              onChange={(event) =>
                onCurrencyChange(event.target.value as PackageCurrency)
              }
            >
              {PACKAGE_CURRENCIES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.code} · {item.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
        </label>
      </div>
      <div className="package-grid metal-package-grid">
        {PACKAGES.map((pack, index) => (
          <MetalCard
            key={pack.name}
            pack={pack}
            index={index}
            onChoose={onChoose}
            motionOff={motionOff}
            currency={currency}
            rates={rates}
          />
        ))}
      </div>
      <p className="package-market-note">
        INR shows India pricing. Other currencies show international pricing.
        Final scope and fees are confirmed in your proposal.
      </p>
    </>
  );
}
