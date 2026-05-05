import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Loader2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").or(z.literal("")),
  city: z.string().min(1, "City is required"),
  notes: z.string().optional(),
  honeypot: z.string().max(0, "Bot detected"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      city: "Bengaluru",
      notes: "",
      honeypot: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (values.honeypot) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-10 flex flex-col items-center gap-3" data-testid="form-success">
        <CheckCircle className="text-primary w-14 h-14" />
        <h3 className="text-xl font-semibold text-slate-800" style={{fontFamily:'Playfair Display,serif'}}>Thank you!</h3>
        <p className="text-slate-600 text-sm max-w-xs">We've received your request and will call you back shortly. For urgent needs, WhatsApp us directly.</p>
        <a
          href="https://wa.me/919382004276"
          className="mt-2 inline-flex items-center gap-2 bg-green-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-green-400 transition-colors"
          data-testid="button-whatsapp-success"
        >
          WhatsApp Us Now
        </a>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" data-testid="contact-form">
        <input type="text" name="honeypot" className="hidden" {...form.register("honeypot")} aria-hidden="true" tabIndex={-1} />

        <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 font-medium text-sm">Full Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Your name" className="bg-white border-slate-200 rounded-xl" data-testid="input-name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 font-medium text-sm">Phone Number *</FormLabel>
                <FormControl>
                  <Input placeholder="Your mobile number" className="bg-white border-slate-200 rounded-xl" data-testid="input-phone" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 font-medium text-sm">Email</FormLabel>
                <FormControl>
                  <Input placeholder="your@email.com" className="bg-white border-slate-200 rounded-xl" data-testid="input-email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700 font-medium text-sm">City *</FormLabel>
                <FormControl>
                  <Input placeholder="Bengaluru" className="bg-white border-slate-200 rounded-xl" data-testid="input-city" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-700 font-medium text-sm">Notes / Requirements</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us about your care requirements..."
                  className="bg-white border-slate-200 rounded-xl resize-none"
                  rows={3}
                  data-testid="input-notes"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold py-3.5 rounded-xl transition-colors disabled:opacity-60 text-sm"
          data-testid="button-submit"
        >
          {loading ? <Loader2 className="animate-spin" size={16} /> : null}
          Request Call Back
        </button>
      </form>
    </Form>
  );
}
