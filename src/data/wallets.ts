// The only place on the site with donation addresses.
// They must match the "Support the project" section of both project READMEs.

export type WalletId = 'trx' | 'evm' | 'sol' | 'btc';

export interface Wallet {
  id: WalletId;
  address: string;
}

export const wallets: readonly Wallet[] = [
  { id: 'trx', address: 'TAqGEvmDTw2ro4BKQmcPPtqK5xEMfNaiSX' },
  { id: 'evm', address: '0x783C192d69fE5E9DAfa1dC2c41FeE272122AE031' },
  { id: 'sol', address: '38gidbL2ocv5c6CK7zP7c3QWVHisYyqhnrMV3tuaYpgp' },
  { id: 'btc', address: 'bc1qsdys5hvx7vlxp25mz77hfgz2l35x8klc8z2npx' },
];
