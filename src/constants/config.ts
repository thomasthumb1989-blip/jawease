export const Config = {
  revenueCat: {
    iosKey: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ?? '',
    androidKey: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ?? '',
    // The entitlement's Identifier exactly as it is set in RevenueCat
    // (Product catalog > Entitlements). It must match character for
    // character, space included, or a paying user is never unlocked.
    entitlementId: 'JawEase Pro',
  },
  store: {
    iosAppId: process.env.EXPO_PUBLIC_IOS_APP_ID ?? '',
    androidPackage: 'uk.karamafandi.jawease',
  },
  legal: {
    privacyUrl: 'https://thomasthumb1989-blip.github.io/jawease/privacy.html',
    termsUrl: 'https://thomasthumb1989-blip.github.io/jawease/terms.html',
  },
} as const;
