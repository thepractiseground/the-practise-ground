import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and cancellation policy for voluntary payments made to support The Practise Ground. Nothing is sold or shipped; mistaken or duplicate payments are returned.",
  alternates: { canonical: "https://www.thepractiseground.in/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-theme-gradient min-h-screen">
      <section className="bg-gradient-to-r from-brand-navy to-blue-800 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Refund &amp; Cancellation Policy</h1>
          <p className="text-white/80 text-lg">Last updated: December 2026</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 space-y-8 text-gray-700 leading-relaxed">

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-3">What payments are for</h2>
            <p>
              Everything on The Practise Ground is free to use. Parents, teachers and other visitors can
              choose to make a voluntary payment to support the website. These payments are not a purchase:
              no product, course, subscription or extra content is sold in return, and nothing is shipped
              or delivered.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-3">Refunds</h2>
            <p className="mb-3">
              Because payments are voluntary and nothing is sold, they are not normally refunded.
            </p>
            <p className="mb-3">
              <strong>Payments made by mistake will be returned.</strong> If you paid the wrong amount,
              paid twice, or did not mean to pay, email{" "}
              <a href="mailto:hello@thepractiseground.in" className="text-brand-orange hover:underline">
                hello@thepractiseground.in
              </a>{" "}
              within 7 days of the payment. Include the date, the amount and the transaction or UPI
              reference number.
            </p>
            <p>
              Approved refunds are sent back to the original payment method (UPI, card or PayPal) within
              7 working days. Your bank or payment provider may take a few more days to show it.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-3">Failed payments</h2>
            <p>
              If a UPI or card payment shows as failed but money was taken from your account, it is
              normally reversed automatically by your bank, usually within 5 working days. If it is not,
              contact your bank first, then email us with the transaction reference and we will help.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-3">Cancellations</h2>
            <p>
              All payments are one-time. There are no subscriptions or automatic repeat payments, so
              there is nothing to cancel. Stopping support simply means not making another payment.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-3">Shipping and delivery</h2>
            <p>
              The Practise Ground does not sell or ship any physical goods. All quizzes, guides and
              printables are available free on the website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy mb-3">Contact</h2>
            <p>
              For any question about a payment, email{" "}
              <a href="mailto:hello@thepractiseground.in" className="text-brand-orange hover:underline">
                hello@thepractiseground.in
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-brand-orange hover:underline">
                Contact page
              </Link>. See also our{" "}
              <Link href="/terms" className="text-brand-orange hover:underline">Terms of Use</Link> and{" "}
              <Link href="/privacy" className="text-brand-orange hover:underline">Privacy Policy</Link>.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
