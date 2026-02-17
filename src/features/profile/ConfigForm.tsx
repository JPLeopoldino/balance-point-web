"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useConfig, useUpdateConfig } from "@/hooks/useProfile";
import { useConfigStore } from "@/store/configStore";
import { configSchema, type ConfigFormData } from "@/lib/validations";

export function ConfigForm() {
  const { data: config } = useConfig();
  const updateConfig = useUpdateConfig();
  const setTheme = useConfigStore((s) => s.setTheme);

  const form = useForm<ConfigFormData>({
    resolver: zodResolver(configSchema),
    defaultValues: {
      language: "en",
      theme: "system",
      currency: "USD",
      notification_enabled: false,
      notification_days_before: 7,
    },
  });

  useEffect(() => {
    if (config) {
      const theme = (config.theme as "light" | "dark" | "system") || "system";
      setTheme(theme);
      form.reset({
        language: config.language,
        theme,
        currency: config.currency,
        notification_enabled: config.notification_enabled,
        notification_days_before: config.notification_days_before,
      });
    }
  }, [config, form, setTheme]);

  const onSubmit = (data: ConfigFormData) => {
    updateConfig.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="theme"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Theme</FormLabel>
              <Select
                onValueChange={(value) => {
                  const theme = value as "light" | "dark" | "system";
                  setTheme(theme);
                  field.onChange(value);
                }}
                value={field.value ?? "system"}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Theme" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="currency"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Currency</FormLabel>
              <FormControl>
                <Input placeholder="USD" {...field} maxLength={3} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notification_enabled"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border p-4">
              <FormLabel>Notifications</FormLabel>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notification_days_before"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Remind me (days before)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={1}
                  max={31}
                  {...field}
                  value={field.value ?? 7}
                  onChange={(e) =>
                    field.onChange(
                      e.target.value ? parseInt(e.target.value, 10) : 7
                    )
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={updateConfig.isPending}>
          Save settings
        </Button>
      </form>
    </Form>
  );
}
