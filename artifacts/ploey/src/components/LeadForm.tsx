import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  contact: z.string().min(5, "Phone or Email is required"),
  service: z.string({ required_error: "Select a service type" }),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function LeadForm({ compact = false }: { compact?: boolean }) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      contact: "",
      message: "",
    },
  });

  function onSubmit(data: FormValues) {
    console.log("Form submitted:", data);
    setIsSubmitted(true);
    // In a real app, send to API here
  }

  if (isSubmitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-primary/10 border-2 border-primary border-dashed rounded-none clip-panel">
        <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
        <h3 className="font-display text-2xl font-bold text-white uppercase mb-2">Request Received</h3>
        <p className="text-gray-300 font-sans text-sm">
          A tactical specialist will contact you shortly to configure your defense setup.
        </p>
        <Button 
          variant="outline" 
          className="mt-6 border-primary text-primary hover:bg-primary hover:text-black rounded-none uppercase font-display font-bold tracking-wider"
          onClick={() => setIsSubmitted(false)}
        >
          Send Another
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white font-sans font-medium uppercase tracking-wider text-xs">Full Name</FormLabel>
              <FormControl>
                <Input 
                  placeholder="John Doe" 
                  className="bg-black/50 border-gray-700 text-white focus-visible:ring-primary focus-visible:border-primary rounded-none h-12" 
                  {...field} 
                />
              </FormControl>
              <FormMessage className="text-destructive font-sans text-xs" />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="contact"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white font-sans font-medium uppercase tracking-wider text-xs">Phone or Email</FormLabel>
              <FormControl>
                <Input 
                  placeholder="0834177402 or email@example.com" 
                  className="bg-black/50 border-gray-700 text-white focus-visible:ring-primary focus-visible:border-primary rounded-none h-12" 
                  {...field} 
                />
              </FormControl>
              <FormMessage className="text-destructive font-sans text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white font-sans font-medium uppercase tracking-wider text-xs">System Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-black/50 border-gray-700 text-white focus:ring-primary focus:border-primary rounded-none h-12">
                    <SelectValue placeholder="Select configuration..." />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-gray-900 border-gray-700 text-white rounded-none">
                  <SelectItem value="cctv">CCTV Surveillance</SelectItem>
                  <SelectItem value="alarm">Intrusion Alarm</SelectItem>
                  <SelectItem value="access">Access Control</SelectItem>
                  <SelectItem value="automation">Smart Automation</SelectItem>
                  <SelectItem value="full">Full Package Defense</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-destructive font-sans text-xs" />
            </FormItem>
          )}
        />

        {!compact && (
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white font-sans font-medium uppercase tracking-wider text-xs">Target Location Details</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Briefly describe the premises (optional)" 
                    className="bg-black/50 border-gray-700 text-white focus-visible:ring-primary focus-visible:border-primary rounded-none min-h-[80px] resize-none" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-destructive font-sans text-xs" />
              </FormItem>
            )}
          />
        )}

        <Button 
          type="submit" 
          className="w-full bg-primary hover:bg-white text-black font-display font-black text-xl uppercase tracking-widest h-14 rounded-none transition-colors -skew-x-6 transform hover:scale-[1.02] active:scale-[0.98] mt-4"
        >
          <div className="skew-x-6 flex items-center justify-center gap-2">
            Initiate Protocol
            <AlertCircle className="w-5 h-5" />
          </div>
        </Button>
      </form>
    </Form>
  );
}
