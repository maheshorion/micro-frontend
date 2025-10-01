import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class LocaleFormattingService {
  formatDateTime(
    isoDate: string,
    locale: string,
    timeZone: string,
    format:
      | string
      | "short"
      | "medium"
      | "long"
      | "full"
      | Intl.DateTimeFormatOptions = "medium"
  ): string {
    const date = new Date(isoDate);

    let options: Intl.DateTimeFormatOptions;
    if (typeof format === "string") {
      switch (format) {
        case "short":
          options = { dateStyle: "short", timeStyle: "short" };
          break;
        case "medium":
          options = { dateStyle: "medium", timeStyle: "medium" };
          break;
        case "long":
          options = { dateStyle: "long", timeStyle: "long" };
          break;
        case "full":
          options = { dateStyle: "full", timeStyle: "full" };
          break;
        default:
          options = { dateStyle: "medium", timeStyle: "short" };
      }
    } else {
      options = format;
    }

    return new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(
      date
    );
  }

  formatNumber(
    value: number,
    locale: string,
    options?: Intl.NumberFormatOptions
  ): string {
    return new Intl.NumberFormat(locale, options).format(value);
  }

  formatCurrency(
    value: number,
    currency: string,
    locale: string,
    options?: Intl.NumberFormatOptions
  ): string {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      ...options,
    }).format(value);
  }
}
