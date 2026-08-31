import { apiVerifyPurchase } from '../../auth/apiService/authApi';

export interface IapProduct {
  productId: string;
  coins: number;
  priceLabel: string;
  title: string;
}

export const IAP_PRODUCTS: IapProduct[] = [
  {
    productId: 'com.rabin.brainbattle.mobile.coins1000',
    coins: 1000,
    priceLabel: '$0.99',
    title: 'Small Pack',
  },
  {
    productId: 'com.rabin.brainbattle.mobile.coins5000',
    coins: 5000,
    priceLabel: '$3.99',
    title: 'Medium Pack',
  },
  {
    productId: 'com.rabin.brainbattle.mobile.coins15000',
    coins: 15000,
    priceLabel: '$9.99',
    title: 'Large Pack',
  },
  {
    productId: 'com.rabin.brainbattle.mobile.coins50000',
    coins: 50000,
    priceLabel: '$24.99',
    title: 'Mega Pack',
  },
];

export type IapResult =
  { ok: true; coins: number } | { ok: false; error: string };

type RevenueCatPurchases = {
  getOfferings: () => Promise<{
    current: {
      availablePackages: Array<{
        product: { identifier: string };
      }>;
    } | null;
  }>;
  purchasePackage: (opts: {
    aPackage: { product: { identifier: string } };
  }) => Promise<{ customerInfo: { latestExpirationDate: string | null } }>;
};

async function loadRevenueCat(): Promise<RevenueCatPurchases | null> {
  try {
    const id = '@revenuecat/purchases-capacitor';
    const mod = (await import(/* @vite-ignore */ id)) as {
      Purchases?: RevenueCatPurchases;
    };
    return mod.Purchases ?? null;
  } catch {
    return null;
  }
}

export async function purchaseCoins(productId: string): Promise<IapResult> {
  try {
    const Purchases = await loadRevenueCat();

    if (!Purchases) {
      return { ok: false, error: 'iapUnavailable' };
    }

    const offerings = await Purchases.getOfferings();
    const pkg = offerings.current?.availablePackages.find(
      (p: { product: { identifier: string } }) =>
        p.product.identifier === productId,
    );
    if (!pkg) {
      return { ok: false, error: 'productNotFound' };
    }

    const { customerInfo } = await Purchases.purchasePackage({ aPackage: pkg });
    const transactionId =
      customerInfo.latestExpirationDate ?? `txn-${Date.now()}`;

    const result = await apiVerifyPurchase(transactionId, productId);
    if (result.alreadyProcessed) {
      return { ok: false, error: 'alreadyProcessed' };
    }
    return { ok: true, coins: result.coins };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'unknownError';
    return { ok: false, error: message };
  }
}
