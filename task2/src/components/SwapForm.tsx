import { useState, useMemo } from "react";
import Select from "react-select";
import type { SingleValue } from "react-select";
import { usePrices } from "../hook/usePrices";
import { getTokenIcon } from "../utils/getTokenIcon";
import "../styles/swap.css";

interface TokenOption {
  value: string;
  label: string;
  icon: string;
}

const SwapForm: React.FC = () => {
  const { prices, loading: pricesLoading, error } = usePrices();
  const tokens = Object.keys(prices).sort();

  const [from, setFrom] = useState<SingleValue<TokenOption>>(null);
  const [to, setTo] = useState<SingleValue<TokenOption>>(null);
  const [amount, setAmount] = useState<string>("");
  const [swapLoading, setSwapLoading] = useState(false);
  const [rotated, setRotated] = useState(false);

  const numericAmount = Number(amount);

  const rate = useMemo(() => {
    if (!from || !to || from.value === to.value) return 0;
    return prices[from.value] / prices[to.value];
  }, [from, to, prices]);

  const handleSwap = async () => {
    if (!numericAmount || numericAmount <= 0)
      return alert("Enter a valid amount");
    if (!from || !to || from.value === to.value)
      return alert("Select different tokens");

    setSwapLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSwapLoading(false);

    alert(
      `Swapped ${numericAmount} ${from.value} ≈ ${(
        numericAmount * rate
      ).toFixed(4)} ${to.value}`
    );
  };

  const options: TokenOption[] = tokens.map((t) => ({
    value: t,
    label: t,
    icon: getTokenIcon(t),
  }));

  const formatOptionLabel = ({ icon, label }: TokenOption) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <img src={icon} alt={label} width={24} height={24} />
      <span>{label}</span>
    </div>
  );

  return (
    <div className="swap-wrapper">
      {pricesLoading && <div className="loading">Loading prices…</div>}
      {error && <div className="error">{error}</div>}

      {!pricesLoading && !error && (
        <div className="swap-card">
          <h2>Swap</h2>

          {/* Pay Panel */}
          <div className="panel">
            <label>You pay</label>
            <div className="row">
              <input
                type="number"
                placeholder="0.0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <Select
                value={from}
                onChange={setFrom}
                options={options}
                isSearchable={false}
                formatOptionLabel={formatOptionLabel}
                placeholder="Token"
                styles={{
                  control: (base) => ({
                    ...base,
                    minWidth: 120,
                    backgroundColor: "#0b1225",
                    borderColor: "#1e293b",
                    cursor: "pointer",
                  }),
                  option: (base, state) => ({
                    ...base,
                    backgroundColor: state.isSelected ? "#2563eb" : "#0b1225",
                    color: "#ffffff",
                    cursor: "pointer",
                    ":hover": { backgroundColor: "#1e293b" },
                  }),
                  placeholder: (base) => ({ ...base, color: "#ffffff" }),
                  singleValue: (base) => ({ ...base, color: "#ffffff" }),
                  menu: (base) => ({
                    ...base,
                    backgroundColor: "#0b1225",
                    zIndex: 9999,
                  }),
                }}
              />
            </div>
          </div>

          {/* Swap Arrow */}
          <div className="swap-arrow">
            <span className="start"></span>
            <span className="middle">↓</span>
            <span
              className={`end ${rotated ? "rotated" : ""}`}
              onClick={() => {
                setFrom(to);
                setTo(from);
                setRotated(!rotated);
              }}
              role="button"
              aria-label="Switch tokens"
              style={{ transform: rotated ? "rotate(180deg)" : "rotate(0deg)" }}
            >
              ⇅
            </span>
          </div>

          {/* Receive Panel */}
          <div className="panel">
            <label>You receive</label>
            <div className="row">
              <input
                disabled
                value={
                  rate && from && to ? (numericAmount * rate).toFixed(4) : ""
                }
                placeholder="0.0"
              />
              <Select
                value={to}
                onChange={setTo}
                options={options}
                isSearchable={false}
                formatOptionLabel={formatOptionLabel}
                placeholder="Token"
                styles={{
                  control: (base) => ({
                    ...base,
                    minWidth: 120,
                    backgroundColor: "#0b1225",
                    borderColor: "#1e293b",
                    cursor: "pointer",
                  }),
                  option: (base, state) => ({
                    ...base,
                    backgroundColor: state.isSelected ? "#2563eb" : "#0b1225",
                    color: "#ffffff",
                    cursor: "pointer",
                    ":hover": { backgroundColor: "#1e293b" },
                  }),
                  placeholder: (base) => ({ ...base, color: "#ffffff" }),
                  singleValue: (base) => ({ ...base, color: "#ffffff" }),
                  menu: (base) => ({
                    ...base,
                    backgroundColor: "#0b1225",
                    zIndex: 9999,
                  }),
                }}
              />
            </div>
          </div>

          <div className="price-info">
            <div>
              Rate: 1 {from?.value} ≈ {rate.toFixed(4)} {to?.value}
            </div>
            <div className="hint">No fees · Estimated output</div>
          </div>

          <button disabled={!rate || swapLoading} onClick={handleSwap}>
            {swapLoading ? <span className="spinner" /> : "Swap"}
          </button>
        </div>
      )}
    </div>
  );
};

export default SwapForm;
