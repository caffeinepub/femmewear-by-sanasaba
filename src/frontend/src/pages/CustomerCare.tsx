import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Mail, MapPin, MessageCircle, Package, Phone } from "lucide-react";
import { motion } from "motion/react";

const faqs = [
  {
    q: "What is your return policy?",
    a: "We accept returns within 7 days of delivery. Items must be in original, unwashed condition with all tags intact. Contact us via phone or email to initiate a return and we will guide you through the process.",
  },
  {
    q: "How do I track my order?",
    a: "Once your order is shipped, you will receive a tracking number via WhatsApp or SMS. You can also call us at +91 8591217366 for real-time updates on your delivery status.",
  },
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes! We offer Cash on Delivery (COD) across India. For COD orders, payment is collected at the time of delivery. A small COD handling fee may apply.",
  },
  {
    q: "How do I find the right size?",
    a: "Refer to our Size Guide below. We recommend measuring your bust, waist, and hips and comparing with the chart. If you are between sizes, we suggest sizing up for comfort. Feel free to contact us for personalised advice.",
  },
];

const sizeGuide = [
  { size: "S", bust: "80–84", waist: "62–66", hips: "88–92" },
  { size: "M", bust: "85–89", waist: "67–71", hips: "93–97" },
  { size: "L", bust: "90–95", waist: "72–77", hips: "98–103" },
  { size: "XL", bust: "96–102", waist: "78–84", hips: "104–110" },
];

export function CustomerCare({ onShopNow }: { onShopNow: () => void }) {
  return (
    <main className="max-w-3xl mx-auto px-4 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <p className="font-body text-xs tracking-[0.25em] uppercase text-muted-foreground mb-2">
          We&apos;re Here to Help
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
          Customer Care
        </h1>
        <p className="font-body text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto">
          Have a question or need assistance? We&apos;re just a message away.
          Your satisfaction is our top priority.
        </p>
      </motion.div>

      {/* Contact Us */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-12"
        data-ocid="customer-care.section"
      >
        <h2 className="font-display text-2xl font-bold text-primary mb-5">
          Contact Us
        </h2>
        <div className="flex flex-col gap-4">
          <a
            href="tel:+918591217366"
            data-ocid="customer-care.phone.link"
            className="flex items-start gap-4 p-5 border border-border hover:border-primary hover:bg-primary/5 transition-colors rounded-sm group"
          >
            <span className="mt-0.5 p-2 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
              <Phone className="w-5 h-5 text-primary" />
            </span>
            <div>
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1">
                Phone
              </p>
              <p className="font-body text-foreground">+91 8591217366</p>
            </div>
          </a>

          <a
            href="mailto:sanasabacollection@gmail.com"
            data-ocid="customer-care.email.link"
            className="flex items-start gap-4 p-5 border border-border hover:border-primary hover:bg-primary/5 transition-colors rounded-sm group"
          >
            <span className="mt-0.5 p-2 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
              <Mail className="w-5 h-5 text-primary" />
            </span>
            <div>
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1">
                Email
              </p>
              <p className="font-body text-foreground">
                sanasabacollection@gmail.com
              </p>
            </div>
          </a>

          <a
            href="https://maps.google.com/?q=Muhammad+Ali+Road+Mumbai"
            target="_blank"
            rel="noreferrer"
            data-ocid="customer-care.address.link"
            className="flex items-start gap-4 p-5 border border-border hover:border-primary hover:bg-primary/5 transition-colors rounded-sm group"
          >
            <span className="mt-0.5 p-2 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
              <MapPin className="w-5 h-5 text-primary" />
            </span>
            <div>
              <p className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-1">
                Address
              </p>
              <p className="font-body text-foreground">
                69/9A Tohid Mention, First Floor above Patel Rumal House,
                Muhammad Ali Road, Mumbai, Maharashtra 400003
              </p>
            </div>
          </a>
        </div>
      </motion.section>

      {/* Shipping & Returns */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <h2 className="font-display text-2xl font-bold text-primary mb-4">
          Shipping &amp; Returns
        </h2>
        <div className="p-6 border border-border rounded-sm bg-secondary/40">
          <div className="flex items-start gap-3 mb-4">
            <Package className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="font-body font-semibold text-foreground mb-1">
                Delivery
              </p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                We ship across India within 5–7 business days. Orders are
                dispatched within 1–2 working days of confirmation. You will
                receive a tracking update once your parcel is on its way.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="font-body font-semibold text-foreground mb-1">
                Returns
              </p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Returns are accepted within 7 days of delivery in original,
                unworn condition with tags attached. To initiate a return,
                contact us via WhatsApp or call +91 8591217366 — we will arrange
                pickup at no extra charge.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Size Guide */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-12"
        data-ocid="customer-care.size-guide.section"
      >
        <h2 className="font-display text-2xl font-bold text-primary mb-4">
          Size Guide
        </h2>
        <p className="font-body text-sm text-muted-foreground mb-4">
          All measurements are in centimetres (cm). Measure over your
          undergarments for best accuracy.
        </p>
        <div className="border border-border rounded-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/60">
                <TableHead className="font-body text-xs tracking-widest uppercase text-foreground">
                  Size
                </TableHead>
                <TableHead className="font-body text-xs tracking-widest uppercase text-foreground">
                  Bust (cm)
                </TableHead>
                <TableHead className="font-body text-xs tracking-widest uppercase text-foreground">
                  Waist (cm)
                </TableHead>
                <TableHead className="font-body text-xs tracking-widest uppercase text-foreground">
                  Hips (cm)
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sizeGuide.map((row) => (
                <TableRow
                  key={row.size}
                  className="hover:bg-primary/5 transition-colors"
                >
                  <TableCell className="font-body font-semibold text-primary">
                    {row.size}
                  </TableCell>
                  <TableCell className="font-body text-foreground">
                    {row.bust}
                  </TableCell>
                  <TableCell className="font-body text-foreground">
                    {row.waist}
                  </TableCell>
                  <TableCell className="font-body text-foreground">
                    {row.hips}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </motion.section>

      {/* FAQs */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-12"
        data-ocid="customer-care.faq.section"
      >
        <h2 className="font-display text-2xl font-bold text-primary mb-4">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              value={`faq-${i}`}
              className="border-border"
            >
              <AccordionTrigger
                data-ocid={`customer-care.faq.item.${i + 1}`}
                className="font-body text-sm font-semibold text-foreground text-left hover:text-primary transition-colors py-4"
              >
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.section>

      {/* Track My Order */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-12"
      >
        <h2 className="font-display text-2xl font-bold text-primary mb-4">
          Track My Order
        </h2>
        <div className="p-6 border border-border rounded-sm bg-secondary/40 flex items-start gap-4">
          <span className="p-2 bg-primary/10 rounded-sm shrink-0">
            <Package className="w-5 h-5 text-primary" />
          </span>
          <p className="font-body text-sm text-muted-foreground leading-relaxed">
            To track your order, contact us via{" "}
            <a
              href="https://wa.me/918591217366"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              WhatsApp
            </a>{" "}
            or call{" "}
            <a
              href="tel:+918591217366"
              className="text-primary hover:underline"
            >
              +91 8591217366
            </a>
            . Please have your order ID ready for faster assistance.
          </p>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <button
          type="button"
          data-ocid="customer-care.primary_button"
          onClick={onShopNow}
          className="font-body text-xs tracking-widest uppercase px-10 py-3.5 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors"
        >
          Continue Shopping
        </button>
      </motion.div>
    </main>
  );
}
