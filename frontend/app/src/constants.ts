"use client";

import type { BranchId, ChainId, CollateralSymbol, IcStrategy, RiskLevel } from "@/src/types";

import { vEnvLegacyCheck } from "@/src/valibot-utils";
import * as dn from "dnum";
import * as v from "valibot";
import { maxUint256 } from "viem";

// make sure the icons in /public/fork-icons/
// are 54x54px, especially for PNGs.
export const FORKS_INFO = [
  ["Felix", "/fork-icons/felix.png"],
  ["Orki Finance", "/fork-icons/orki.svg"],
  ["Quill Finance", "/fork-icons/quill.svg"],
] as const;

// TODO: make it possible to override this in the env
export const TOKEN_ICON_URL = "https://assets.smold.app/api/token/{chainId}/{tokenAddress}/logo.svg";

export const ONE_SECOND = 1000;
export const ONE_MINUTE = 60 * ONE_SECOND;
export const ONE_HOUR = 60 * ONE_MINUTE;
export const ONE_DAY = 24 * ONE_HOUR;
export const ONE_YEAR_D18 = 365n * 24n * 60n * 60n * BigInt(1e18);

export const GAS_MIN_HEADROOM = 100_000;
export const GAS_RELATIVE_HEADROOM = 0.25;
export const GAS_ALLOCATE_LQTY_MIN_HEADROOM = 350_000;

export const LOCAL_STORAGE_PREFIX = "liquity2:";

export const LEVERAGE_FACTOR_MIN = 1.1;
export const LEVERAGE_FACTOR_DEFAULT = 1.5;
export const LEVERAGE_FACTOR_PRECISION = 0.1;

export const MAX_LTV_ALLOWED_RATIO = 0.916666667; // ratio of the max LTV allowed by the app (when opening a position)
export const MAX_LTV_RESERVE_RATIO = 0.04; // ratio of the max LTV in non-limited mode (e.g. when updating a position), to prevent reaching the max LTV

export const ETH_MAX_RESERVE = dn.from(0.1, 18); // leave 0.1 ETH when users click on "max" to deposit from their account

export const ETH_GAS_COMPENSATION = dn.from(0.0375, 18); // see contracts/src/Dependencies/Constants.sol

export const INTEREST_RATE_ADJ_COOLDOWN = 7 * 24 * 60 * 60; // 7 days in seconds

// interest rate field config
export const INTEREST_RATE_START = 0.005; // 0.5%
export const INTEREST_RATE_END = 0.25; // 25%
export const INTEREST_RATE_MAX = 2.5; // 250%
export const INTEREST_RATE_DEFAULT = 0.1; // 10%
export const INTEREST_RATE_PRECISE_UNTIL = 0.1; // use precise increments until 10%
export const INTEREST_RATE_INCREMENT_PRECISE = 0.001; // 0.1% increments (precise)
export const INTEREST_RATE_INCREMENT_NORMAL = 0.005; // 0.5% increments (normal)

export const SP_YIELD_SPLIT = 75n * 10n ** 16n; // 75%

export const DATA_REFRESH_INTERVAL = 30_000;
export const PRICE_REFRESH_INTERVAL = 60_000;
export const DATA_STALE_TIME = 5_000;

export const LEVERAGE_SLIPPAGE_TOLERANCE = 0.0005; // 0.05%
export const LEVERAGE_PRICE_IMPACT_HIGH = 0.01; // 1%
export const MAX_UPFRONT_FEE = maxUint256;
export const MIN_DEBT = dn.from(2000, 18);

export const TROVE_STATUS_NONEXISTENT = 0;
export const TROVE_STATUS_ACTIVE = 1;
export const TROVE_STATUS_CLOSED_BY_OWNER = 2;
export const TROVE_STATUS_CLOSED_BY_LIQUIDATION = 3;
export const TROVE_STATUS_ZOMBIE = 4;

export const REDEMPTION_MAX_ITERATIONS_PER_COLL = 25;
export const REDEMPTION_FEE_HIGH = 0.01; // 1%
export const REDEMPTION_SLIPPAGE_TOLERANCE = 0.001; // 0.1%

// XXX what is the point of this?
export const MAX_COLLATERAL_DEPOSITS: Record<CollateralSymbol, dn.Dnum> = {
  ETH: dn.from(100_000_000n, 18),
  WSTETH: dn.from(100_000_000n, 18),
  RETH: dn.from(100_000_000n, 18),
};

// DEBT suggestions, as ratios of the max LTV
export const DEBT_SUGGESTIONS = [
  0.3,
  0.6,
  0.8,
];

// ltv risk levels, as ratios of the max ltv
export const LTV_RISK: Record<Exclude<RiskLevel, "low" | "not-applicable">, number> = {
  medium: 0.54,
  high: 0.73,
};

// redemption risk levels, as debt positioning ratios
export const REDEMPTION_RISK: Record<Exclude<RiskLevel, "high" | "not-applicable">, number> = {
  medium: 0.05, // 5% of total debt in front
  low: 0.60, // 60% of total debt in front
};

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000"
// default LEGACY_CHECKS when not set by the env
export const DEFAULT_LEGACY_CHECKS = new Map<
  ChainId,
  Exclude<v.InferOutput<ReturnType<typeof vEnvLegacyCheck>>, boolean>
>([
  // mainnet
  [1, {
    BOLD_TOKEN: "0xb01dd87b29d187f3e3a4bf6cdaebfb97f3d9ab98",
    COLLATERAL_REGISTRY: "0xd99de73b95236f69a559117ecd6f519af780f3f7",
    GOVERNANCE: "0x636deb767cd7d0f15ca4ab8ea9a9b26e98b426ac",
    INITIATIVES_SNAPSHOT_URL: "/initiatives-snapshot-1.json",
    TROVES_SNAPSHOT_URL: "/troves-snapshot-1.json",
    BRANCHES: [{
      symbol: "ETH",
      name: "ETH",
      COLL_TOKEN: "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2",
      LEVERAGE_ZAPPER: "0x978d7188ae01881d254ad7e94874653b0c268004",
      STABILITY_POOL: "0xf69eb8c0d95d4094c16686769460f678727393cf",
      TROVE_MANAGER: "0x81d78814df42da2cab0e8870c477bc3ed861de66",
    }, {
      symbol: "WSTETH",
      name: "wstETH",
      COLL_TOKEN: "0x7f39c581f595b53c5cb19bd0b3f8da6c935e2ca0",
      LEVERAGE_ZAPPER: "0xc3d864adc2a9b49d52e640b697241408d896179f",
      STABILITY_POOL: "0xcf46dab575c364a8b91bda147720ff4361f4627f",
      TROVE_MANAGER: "0xb47ef60132deabc89580fd40e49c062d93070046",
    }, {
      symbol: "RETH",
      name: "rETH",
      COLL_TOKEN: "0xae78736cd615f374d3085123a210448e74fc6393",
      LEVERAGE_ZAPPER: "0x7d5f19a1e48479a95c4eb40fd1a534585026e7e5",
      STABILITY_POOL: "0xc4463b26be1a6064000558a84ef9b6a58abe4f7a",
      TROVE_MANAGER: "0xde026433882a9dded65cac4fff8402fafff40fca",
    }],
  }],
  // sepolia
  [11155111, {
    BOLD_TOKEN: "0xb01d32c05f4aa066eef2bfd4d461833fddd56d0a",
    COLLATERAL_REGISTRY: "0x55cefb9c04724ba3c67d92df5e386c6f1585a83b",
    GOVERNANCE: "0xe3f9ca5398cc3d0099c3ad37d3252e37431555b8",
    INITIATIVES_SNAPSHOT_URL: "/initiatives-snapshot-11155111.json",
    TROVES_SNAPSHOT_URL: "/troves-snapshot-11155111.json",
    BRANCHES: [{
      symbol: "ETH",
      name: "ETH",
      COLL_TOKEN: "0x8116d0a0e8d4f0197b428c520953f302adca0b50",
      LEVERAGE_ZAPPER: "0x482bf4d6a2e61d259a7f97ef6aac8b3ce5dd9f99",
      STABILITY_POOL: "0x89fb98c98792c8b9e9d468148c6593fa0fc47b40",
      TROVE_MANAGER: "0x364038750236739e0cd96d5754516c9b8168fb0c",
    }, {
      symbol: "WSTETH",
      name: "wstETH",
      COLL_TOKEN: "0xff9f477b09c6937ff6313ae90e79022609851a9c",
      LEVERAGE_ZAPPER: "0xea7fb1919bf9bae007df10ad8b748ee75fd5971d",
      STABILITY_POOL: "0x68320bd4bbc16fe14f91501380edaa9ffe5890e1",
      TROVE_MANAGER: "0xa7b57913b5643025a15c80ca3a56eb6fb59d095d",
    }, {
      symbol: "RETH",
      name: "rETH",
      COLL_TOKEN: "0xbdb72f78302e6174e48aa5872f0dd986ed6d98d9",
      LEVERAGE_ZAPPER: "0x251dfe2078a910c644289f2344fac96bffea7c02",
      STABILITY_POOL: "0x8492ad1df9f89e4b6c54c81149058172592e1c94",
      TROVE_MANAGER: "0x310fa1d1d711c75da45952029861bcf0d330aa81",
    }],
  }],
  [84532, {
    BOLD_TOKEN: "0x0f7e4dc1caf772260d37256d88677196cee14846",
    COLLATERAL_REGISTRY: "0xada1aeb454f2b2288ef0b88c0348e081df1abe41",
    GOVERNANCE: ZERO_ADDRESS,
    INITIATIVES_SNAPSHOT_URL: "/initiatives-snapshot-84532.json",
    TROVES_SNAPSHOT_URL: "/troves-snapshot-84532.json",
    BRANCHES: [{
      symbol: "ETH",
      name: "ETH",
      COLL_TOKEN: "0xc4b8411ddf332a653d594b78573185a38437dcf9",
      LEVERAGE_ZAPPER: "0xfa14835402e3aaa9e9727ba2c0ee5938a4ee8eaf",
      STABILITY_POOL: "0x5517d1dc563c7aeb6df034985e88fef1fc6199e6",
      TROVE_MANAGER: "0x369548b95d6719dc4134579f6f5328c876bfbe97",
    }, {
      symbol: "WSTETH",
      name: "wstETH",
      COLL_TOKEN: "0xff8a2cccebdc5728db3eb9aaf9d6118140ac64ef",
      LEVERAGE_ZAPPER: "0x6f562342f5b2ef8fa8a4c55dfe0125f5f7d2c7d6",
      STABILITY_POOL: "0x70c322010df717d0b39a8a362cf76f82416ce573",
      TROVE_MANAGER: "0x1f52b14286ccc8abd8f08741a4214b19a236ad17",
    }, {
      symbol: "RETH",
      name: "rETH",
      COLL_TOKEN: "0x691bec1c0f9af80efbe51f327054fb0fce276ecc",
      LEVERAGE_ZAPPER: "0xb8774eb5b242ad7daba82d45199b24d7d6f91587",
      STABILITY_POOL: "0x3a41f1abb7a9be1c9568472efed50975f89c68b7",
      TROVE_MANAGER: "0xc78a2b97670b4e80d1d0a82dbeba1127b6db11ca",
      },
      {
      symbol: "CBETH",
      name: "cbETH",
      COLL_TOKEN: "0x9de44DF5bD5D7C29B794479226f9e352764d0311",
      LEVERAGE_ZAPPER: "0xc959ca2a000288ecc830a4f7d53fa767667a355e",
      STABILITY_POOL: "0x4a45b9b2d035e01bddb0b2e76baee05e0de71cae",
      TROVE_MANAGER: "0x1da324cf8c95b8aa0cfe8fd3be205a76e1ca33eb",
      },
      {
      symbol: "CBBTC",
      name: "cbBTC",
      COLL_TOKEN: "0x217AA1299a97017e697d1eC1f19939E356BBefC2",
      LEVERAGE_ZAPPER: "0xf18ce33763d3643d033b1fe49337411acd2fb2cc",
      STABILITY_POOL: "0x4613196277ca566f382d3eb4d780302f8c4952a0",
      TROVE_MANAGER: "0xe286056218364d446b7fe63c01cc7f81769f42dd",
      },
      {
      symbol: "SOL",
      name: "Solana",
      COLL_TOKEN: "0x0a052731984Cb9642c4Fa6D9fFFb0ef5C1fDb437",
      LEVERAGE_ZAPPER: "0x587fa2cb991fd341a1c53df197451d29d3d9a8b1",
      STABILITY_POOL: "0x4a3addf61dd96bedea3b452fd2a84f13fa4884ee",
      TROVE_MANAGER: "0xb8b65e0b42a6a91619929d847bd80d1d5769c321",
      }
    ],
  }],
]);

// default COLL_$INDEX_IC_STRATEGIES values when not set by the env
export const DEFAULT_STRATEGIES: Array<[
  ChainId,
  Array<[BranchId, IcStrategy[]]>,
]> = [
  // mainnet
  [1, [
    // ETH
    [0, [{
      name: "Conservative Strategy",
      address: "0xE507E4d0763851A6287238aadD243948D18AB60a",
    }]],
    // WSTETH
    [1, [{
      name: "Conservative Strategy",
      address: "0x8869a6FB59a8Df330F90D9Fbf46eBfaFf6D4BC14",
    }]],
    // RETH
    [2, [{
      name: "Conservative Strategy",
      address: "0x7700B2D305f47aE82e9598BAb6D7CCb57299A82b",
    }]],
  ]],
];

export const DEFAULT_COMMIT_URL = "https://github.com/liquity/bold/tree/{commit}";
export const DEFAULT_VERSION_URL = "https://github.com/liquity/bold/releases/tag/%40liquity2%2Fapp-v{version}";
