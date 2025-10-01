import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "languageFilter" })
export class LanguageFilterPipe implements PipeTransform {
  transform(languages: any[], search: string): any[] {
    if (!search) return languages;
    return languages.filter(
      (lang) =>
        lang.name.toLowerCase().includes(search.toLowerCase()) ||
        lang.code.toLowerCase().includes(search.toLowerCase())
    );
  }
}
