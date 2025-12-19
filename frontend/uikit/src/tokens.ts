import tokenBold from "./token-icons/bold.svg";
import tokenEth from "./token-icons/eth.svg";
import tokenLqty from "./token-icons/lqty.svg";
import tokenLusd from "./token-icons/lusd.svg";
import tokenReth from "./token-icons/reth.svg";
import tokenSbold from "./token-icons/sbold.svg";
import tokenSteth from "./token-icons/wsteth.svg";
import tokenYbold from "./token-icons/ybold.svg";

import tokenCbeth from "./token-icons/demo.svg";
import tokenCbbtc from "./token-icons/demo.svg";
import tokenSol from "./token-icons/demo.svg";

// any external token, without a known symbol
export type ExternalToken = {
  icon: string;
  name: string;
  symbol: string;
};

// a token with a known symbol (TokenSymbol)
export type Token = ExternalToken & {
  icon: string;
  name: string;
  symbol: TokenSymbol;
};

export type TokenSymbol =
  | "BOLD"
  | "ETH"
  | "LQTY"
  | "LUSD"
  | "RETH"
  | "SBOLD"
  | "YBOLD"
  | "CBETH"
  | "CBBTC"
  | "SOL"
  | "WSTETH";

export type CollateralSymbol = TokenSymbol & ("ETH" | "RETH" | "WSTETH" | "CBETH" | "CBBTC" | "SOL");

export function isTokenSymbol(symbolOrUrl: string): symbolOrUrl is TokenSymbol {
  return (
    symbolOrUrl === "BOLD"
    || symbolOrUrl === "ETH"
    || symbolOrUrl === "LQTY"
    || symbolOrUrl === "LUSD"
    || symbolOrUrl === "RETH"
    || symbolOrUrl === "SBOLD"
    || symbolOrUrl === "YBOLD"
    || symbolOrUrl === "WSTETH"
    || symbolOrUrl === "CBETH"
    || symbolOrUrl === "CBBTC"
    || symbolOrUrl === "SOL"
  );
}

export function isCollateralSymbol(symbol: string): symbol is CollateralSymbol {
  return symbol === "ETH" || symbol === "RETH" || symbol === "WSTETH" || symbol === "CBETH" || symbol === "CBBTC" || symbol === "SOL";
}

export type CollateralToken = Token & {
  collateralRatio: number;
  symbol: CollateralSymbol;
};

export const LUSD: Token = {
  icon: tokenLusd,
  name: "LUSD",
  symbol: "LUSD" as const,
} as const;

export const BOLD: Token = {
  icon: tokenBold,
  name: "BOLD",
  symbol: "BOLD" as const,
} as const;

export const LQTY: Token = {
  icon: tokenLqty,
  name: "LQTY",
  symbol: "LQTY" as const,
} as const;

export const SBOLD: Token = {
  icon: tokenSbold,
  name: "sBOLD",
  symbol: "SBOLD" as const,
} as const;

export const YBOLD: Token = {
  icon: tokenYbold,
  name: "yBOLD",
  symbol: "YBOLD" as const,
} as const;

export const ETH: CollateralToken = {
  collateralRatio: 1.1,
  icon: tokenEth,
  name: "ETH",
  symbol: "ETH" as const,
} as const;

export const RETH: CollateralToken = {
  collateralRatio: 1.2,
  icon: tokenReth,
  name: "rETH",
  symbol: "RETH" as const,
} as const;

export const WSTETH: CollateralToken = {
  collateralRatio: 1.2,
  icon: tokenSteth,
  name: "wstETH",
  symbol: "WSTETH" as const,
} as const;

export const CBETH: CollateralToken = {
  collateralRatio: 1.2,
  icon: tokenCbeth,
  name: "cbETH",
  symbol: "CBETH" as const,
} as const;

export const CBBTC: CollateralToken = {
  collateralRatio: 1.25,
  icon: tokenCbbtc,
  name: "cbBTC",
  symbol: "CBBTC" as const,
} as const;

export const SOL: CollateralToken = {
  collateralRatio: 1.4,
  icon: tokenSol,
  name: "Solana",
  symbol: "SOL" as const,
} as const;

export const COLLATERALS: CollateralToken[] = [ETH, RETH, WSTETH, CBETH, CBBTC, SOL];

export const TOKENS_BY_SYMBOL = {
  BOLD,
  ETH,
  LQTY,
  LUSD,
  RETH,
  SBOLD,
  YBOLD,
  WSTETH,
  CBETH,
  CBBTC,
  SOL,
} as const;
