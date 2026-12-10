// Links de checkout dos planos de assinatura do SaaS.
// Pagamentos via PIX e Cartão de Crédito processados pela Applyfy.

export type PlanId = "monthly" | "lifetime";
export type PaymentMethod = "pix" | "card";

// Preços padrão normais (R$ 147,90 / R$ 247,90) — Somente Applyfy (PIX e Cartão)
export const CHECKOUT_URLS: Record<PlanId, Record<PaymentMethod, string>> = {
  monthly: {
    pix: "https://checkout.applyfy.com.br/checkout/cmr420tnz02eb01or9dy2rfgu?offer=UV1G6YK",
    card: "https://checkout.applyfy.com.br/checkout/cmr420tnz02eb01or9dy2rfgu?offer=UV1G6YK",
  },
  lifetime: {
    pix: "https://checkout.applyfy.com.br/checkout/cmr41g2ie01as01psbzhiv4o1?offer=70BMKVA",
    card: "https://checkout.applyfy.com.br/checkout/cmr41g2ie01as01psbzhiv4o1?offer=70BMKVA",
  },
};

// Mantido para compatibilidade retroativa
export const CHECKOUT_URLS_REGULAR = CHECKOUT_URLS;
export const CHECKOUT_URLS_DISCOUNT = CHECKOUT_URLS;
export const CHECKOUT_LINKS: Record<PlanId, string> = {
  monthly: CHECKOUT_URLS.monthly.card,
  lifetime: CHECKOUT_URLS.lifetime.card,
};

export function getCheckoutUrl(
  plan: PlanId,
  method: PaymentMethod,
  email?: string,
  _hasDiscount: boolean = false
): string {
  const baseUrl = CHECKOUT_URLS[plan]?.[method];
  if (!baseUrl) return "";
  
  if (email && email.trim()) {
    try {
      const url = new URL(baseUrl);
      url.searchParams.set("email", email.trim());
      return url.toString();
    } catch {
      return baseUrl;
    }
  }
  return baseUrl;
}

// ============================================================================
// CONTROLE DE CHECKOUT:
// DIRECT_APPLYFY_ONLY = true:
// - Ao clicar em comprar, redireciona diretamente para o checkout da Applyfy
//   (que processa PIX e Cartão de Crédito).
// ============================================================================
export const DIRECT_APPLYFY_ONLY = true;

export function redirectToCheckout(
  plan: PlanId,
  email?: string,
  _hasDiscount: boolean = false
): void {
  const url = getCheckoutUrl(plan, "card", email);
  if (url) {
    window.location.href = url;
  }
}


