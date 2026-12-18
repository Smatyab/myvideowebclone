import '../styles/globals.css'
import '../styles/grid.css'
import '../styles/quill.css'
import '../styles/text-field.css'

import React from "react";
import HomePage from "./Home";
import { getUserId, getAxiosHeader } from '@/services/domain-checker-server';
import api from '@/services/api';
import { headers, cookies } from 'next/headers';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const headersList = await headers();
  const cookieStore = await cookies();
  const _gclid = cookieStore.get("_gclid")?.value;

  const path = headersList.get("pathname")
  if (path && (path.startsWith('/payment-gateway'))) {
    return <>{children}</>;
  }

  const userId = await getUserId();
  let headerHierarchy = null;
  try {
    const response = await api.getHeaderHierarchy(await getAxiosHeader());
    if (response && response.success) {
      headerHierarchy = response;
    }
  } catch (error) {
  }

  const addHideHeader = cookieStore.get("app_hide_header")?.value;
  const isLimitedTimeOffer = path?.startsWith('/limited-time-offer') || false;
  const isPrivacyPolicy2 = path?.startsWith('/privacy-policy-2') || false;
  const isPrivacyPolicy3 = path?.startsWith('/privacy-policy-3') || false;
  const isPrivacyPolicy4 = path?.startsWith('/privacy-policy-4') || false;
  const isPrivacyPolicy5 = path?.startsWith('/privacy-policy-5') || false;
  const isPrivacyPolicy6 = path?.startsWith('/privacy-policy-6') || false;
  const isPrivacyPolicy7 = path?.startsWith('/privacy-policy-7') || false;
  const isPrivacyPolicy8 = path?.startsWith('/privacy-policy-8') || false;
  const isprivacyPolicy9 = path?.startsWith('/privacy-policy-9') || false;
  const isprivacyPolicy10 = path?.startsWith('/privacy-policy-10') || false;
  const isprivacyPolicy11 = path?.startsWith('/privacy-policy-11') || false;
  const isprivacyPolicy12 = path?.startsWith('/privacy-policy-12') || false;
  const isprivacyPolicy13 = path?.startsWith('/privacy-policy-13') || false;
  const isprivacyPolicy14 = path?.startsWith('/privacy-policy-14') || false;
  const isprivacyPolicy15 = path?.startsWith('/privacy-policy-15') || false;
  const isprivacyPolicy16 = path?.startsWith('/privacy-policy-16') || false;
  const isprivacyPolicy17 = path?.startsWith('/privacy-policy-17') || false;
  const isprivacyPolicy18 = path?.startsWith('/privacy-policy-18') || false;
  const isprivacyPolicy19 = path?.startsWith('/privacy-policy-19') || false;
  const isprivacyPolicy20 = path?.startsWith('/privacy-policy-20') || false;
  const isprivacyPolicy21 = path?.startsWith('/privacy-policy-21') || false;
  const isWib = path?.startsWith('/wib') || path?.startsWith('/after-effects') || false;

  const isPrivacyPolicyPage = isPrivacyPolicy2 || isPrivacyPolicy3 || isPrivacyPolicy4 || isPrivacyPolicy5 || isPrivacyPolicy6 || isPrivacyPolicy7 || isPrivacyPolicy8 || isprivacyPolicy9 || isprivacyPolicy10 || isprivacyPolicy11 || isprivacyPolicy12 || isprivacyPolicy13 || isprivacyPolicy14 || isprivacyPolicy15 || isprivacyPolicy16 || isprivacyPolicy17 || isprivacyPolicy18 || isprivacyPolicy19 || isprivacyPolicy20 || isprivacyPolicy21;

  return (
    <HomePage
      isLoggedIn={!!userId}
      headerHierarchy={headerHierarchy}
      children={children}
      _gclid={_gclid}
      addHideHeader={addHideHeader === "true" || isLimitedTimeOffer || isPrivacyPolicyPage || isWib}
    />
  );
}
