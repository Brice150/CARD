import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContentService } from '../content.service';
import { SiteContent } from '../content.model';

/**
 * Monte un composant autonome avec le strict nécessaire. Le contenu et les
 * entrées sont posés avant le premier rendu, pour que le composant ne soit
 * jamais vu dans un état que l'application ne produit pas.
 */
export async function mount<T>(
  component: Type<T>,
  inputs: Record<string, unknown> = {},
  content?: SiteContent,
): Promise<ComponentFixture<T>> {
  await TestBed.configureTestingModule({
    imports: [component],
    providers: [
      provideZonelessChangeDetection(),
      provideRouter([]),
      provideHttpClient(),
      provideHttpClientTesting(),
    ],
  }).compileComponents();

  if (content) {
    TestBed.inject(ContentService).content.set(content);
  }
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  fixture.detectChanges();
  return fixture;
}

/** Texte rendu par le composant, espaces normalisés. */
export function text(fixture: ComponentFixture<unknown>): string {
  return (fixture.nativeElement.textContent as string)
    .replace(/\s+/g, ' ')
    .trim();
}
