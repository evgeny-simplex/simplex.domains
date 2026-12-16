export interface Deployment {
  chainId: number
  tld: string
  sponsor: string
  namePolicy: string
  resolver: string
  bitcoinHrp: string
  bitcoinReceiveKeys: string[]
  moneroSubaddressPrefix: number
  moneroPrimaryAddresses: string[]
  stripeKey: string
  cardOrigin: string
  pageOrigins: string[]
}

export const MAINNET: Deployment = {
  chainId: 1,
  tld: "simplex",
  sponsor: "0xeC9a522C756e46FB3E44d3405FFDd9368501Eb78",
  namePolicy: "0x5147b65F547b766DBaf520127e8f59834475021E",
  resolver: "0x9BDa37F19b59Cbc58BA75932B3c598947fD88B0A",
  bitcoinHrp: "bc",
  bitcoinReceiveKeys: [],
  moneroSubaddressPrefix: 42,
  moneroPrimaryAddresses: [],
  stripeKey: "pk_live_51UE2YME3EyDDIBrH6nT6UkX9PsbcVVHBek9mELIxeEkNAmpr3fOQJz5zwyvaaFKMPJX1sXpEJ2RNOmosCP3hBo6h00xnY6JGIx",
  cardOrigin: "https://pay.simplex.domains",
  pageOrigins: ["https://simplex.domains"],
}

export const LOCAL: Deployment = {
  chainId: 31337,
  tld: "simplex",
  sponsor: "0x0B306BF915C4d645ff596e518fAf3F9669b97016",
  namePolicy: "0x68B1D87F95878fE05B998F19b66F4baba5De1aed",
  resolver: "0x8A791620dd6260079BF849Dc5567aDC3F2FdC318",
  bitcoinHrp: "bcrt",
  bitcoinReceiveKeys: ["0x036bf340760eb0da07d4d2bbb9d9aee7b7c27891cb72b6388cc0ee8d2a82d33e46"],
  moneroSubaddressPrefix: 36,
  moneroPrimaryAddresses: ["52jzuBBUMty3xPL3JsQxGP74LDuV6E1LS8Zda1PbdqQjGzFmH6N9ep9McbFKMALujVT9S5mKpbEgC5VPhfoAiVj8LdAqbp6"],
  stripeKey: "",
  cardOrigin: "http://127.0.0.1:5180",
  pageOrigins: ["http://127.0.0.1", "http://localhost"],
}

declare const __MAINNET__: boolean

export const SITE: Deployment = typeof __MAINNET__ !== "undefined" && __MAINNET__ ? MAINNET : LOCAL
