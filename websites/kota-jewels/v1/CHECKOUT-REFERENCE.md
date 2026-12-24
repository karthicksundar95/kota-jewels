# Checkout reference

The Kota checkout follows the structure of the 21st.dev **Checkout Block**
reference:

- Contact and delivery information
- Shipping-method selection
- Payment-method selection
- Sticky order summary
- Promo, subtotal, shipping and total calculation
- Shipping, payment and review progression

Related 21st.dev references used for the payment layer:

- Shipping Address Fieldset
- Payment Card Form
- Express Wallets
- Checkout Summary

The implementation is source-owned HTML/CSS/JavaScript adapted to Kota tokens
and copy. It does not copy another retailer's brand, assets or legal content.

The prototype charges £3.95 for UK standard delivery at £25 or below after
discounts, and offers it free above £25. Express delivery remains £7.95.
International standard delivery remains free in the prototype; production
international rates have not been configured.

## Production integration boundary

Provider buttons demonstrate Apple Pay, Google Pay, Shop Pay, PayPal and
Klarna entry points. The page never completes a payment and no card data is
stored. Production release requires a hosted payment provider implementation
such as Stripe Checkout/Elements, Shopify Payments/Shop Pay or an equivalent
PCI-scoped checkout, plus server-side totals, inventory, tax, webhooks and
order creation.
