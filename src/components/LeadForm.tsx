import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface LeadFormProps {
  variant?: "default" | "compact";
}

export const LeadForm = ({ variant = "default" }: LeadFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "תודה על ההרשמה! 🎉",
      description: "גל תחזור אליך בקרוב עם כל הפרטים על הקורס הקרוב.",
    });

    setName("");
    setPhone("");
    setEmail("");
    setIsSubmitting(false);
  };

  if (variant === "compact") {
    return (
      <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
        <Input
          type="text"
          placeholder="שם מלא"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="text-right h-12 text-base"
          dir="rtl"
        />
        <Input
          type="tel"
          placeholder="טלפון"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="text-right h-12 text-base"
          dir="rtl"
        />
        <Input
          type="email"
          placeholder="אימייל"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="text-right h-12 text-base"
          dir="rtl"
        />
        <Button type="submit" variant="cta" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "שולח..." : "שלח פרטים והצטרף עכשיו 🚀"}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto space-y-6 bg-card p-8 rounded-2xl shadow-xl border border-border">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-right block text-base">
          שם מלא
        </Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="text-right h-12 text-base"
          dir="rtl"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-right block text-base">
          טלפון
        </Label>
        <Input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="text-right h-12 text-base"
          dir="rtl"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email" className="text-right block text-base">
          אימייל
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="text-right h-12 text-base"
          dir="rtl"
        />
      </div>
      <Button type="submit" variant="cta" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "שולח..." : "שלח פרטים והצטרף עכשיו 🚀"}
      </Button>
    </form>
  );
};
