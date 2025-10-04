import { Mail, Phone, MapPin, Send, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "Residential",
    message: "",
  });
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    purpose: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const copyToClipboard = async (text: string, item: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(item);
      toast({
        title: "Copied!",
        description: `${item} copied to clipboard`,
      });
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const getGmailLink = () => {
    const to = "shahzarusmani@gmail.com";
    const subject = encodeURIComponent(`Contact Request from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPurpose: ${formData.purpose}\n\nMessage:\n${formData.message}`
    );
    return `https://mail.google.com/mail/u/0/?to=${to}&su=${subject}&body=${body}&tf=cm`;
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    // Accepts 10 digits, or +91/0 followed by 10 digits
    return /^(\+91[\-\s]?)?[0]?[6-9]\d{9}$/.test(phone.trim());
  };

  const validateForm = () => {
    const newErrors: typeof errors = { name: "", email: "", phone: "", purpose: "", message: "" };
    if (!formData.name.trim()) newErrors.name = "Full Name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!validateEmail(formData.email)) newErrors.email = "Enter a valid email address.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!validatePhone(formData.phone)) newErrors.phone = "Enter a valid 10-digit phone number.";
    if (!formData.purpose.trim()) newErrors.purpose = "Project type is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.values(newErrors).every((e) => !e);
  };

  const handleSendGmail = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (!validateForm()) {
      e.preventDefault();
      toast({
        title: "Please fix the errors in the form.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12 md:mb-16 animate-fade-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Get in Touch
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-primary-foreground/80 px-2">
              Let's discuss how we can bring your vision to life
            </p>
            <div className="w-20 h-1 bg-accent mx-auto mt-4 md:mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Info */}
            <div className="space-y-6 md:space-y-8 animate-fade-up">
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 md:w-6 md:h-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm text-primary-foreground/60">Email</p>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm md:text-base truncate">teams@trydye.co.in</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard("teams@trydye.co.in", "Email")}
                          className="h-6 w-6 p-0 hover:bg-accent/20 flex-shrink-0"
                        >
                          {copiedItem === "Email" ? (
                            <Check className="w-3 h-3 text-green-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 md:w-6 md:h-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm text-primary-foreground/60">Phone</p>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm md:text-base">+91 9798417291</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard("+91 9798417291", "Phone")}
                          className="h-6 w-6 p-0 hover:bg-accent/20 flex-shrink-0"
                        >
                          {copiedItem === "Phone" ? (
                            <Check className="w-3 h-3 text-green-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 md:w-6 md:h-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs md:text-sm text-primary-foreground/60">Location</p>
                      <p className="font-semibold text-sm md:text-base">Bengaluru, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Button variant="cta" size="lg" className="w-full sm:w-auto">
                  Schedule a Call
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card text-card-foreground rounded-xl p-6 md:p-8 animate-fade-up animation-delay-200">
              <form className="space-y-4 md:space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm md:text-base">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="text-sm md:text-base"
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm md:text-base">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="text-sm md:text-base"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm md:text-base">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your Phone Number"
                    required
                    className="text-sm md:text-base"
                    inputMode="numeric"
                    pattern="[0-9+ ]*"
                    onKeyPress={e => {
                      // Only allow numbers, +, and space
                      if (!/[0-9+ ]/.test(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose" className="text-sm md:text-base">Project Type</Label>
                  <select
                    id="purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    required
                    className="text-sm md:text-base w-full rounded-md border border-input bg-background px-3 py-2"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.purpose && <p className="text-xs text-red-500 mt-1">{errors.purpose}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm md:text-base">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={4}
                    required
                    className="text-sm md:text-base"
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>
                <a
                  href={getGmailLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  onClick={handleSendGmail}
                >
                  <Button type="button" variant="cta" size="lg" className="w-full">
                    Send Email via Gmail
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;