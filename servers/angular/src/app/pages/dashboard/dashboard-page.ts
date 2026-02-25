import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header';
import { DashboardApiService, PresentationResponse } from '../../services/dashboard-api.service';
import { PresentationGridComponent } from './components/presentation-grid';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, HeaderComponent, PresentationGridComponent],
  template: `
    <div class="min-h-screen bg-[#E9E8F8] font-instrument_sans">
      <app-header></app-header>
      <main class="container mx-auto px-4 py-8 max-w-[1440px]">
        <section>
          <h2 class="text-2xl font-medium mb-6 text-gray-800">
            Slide Presentations
          </h2>
          
          <app-presentation-grid
            [presentations]="presentations()"
            [isLoading]="isLoading()"
            [error]="error()"
            (onPresentationDeleted)="removePresentation($event)"
          ></app-presentation-grid>
        </section>
      </main>
    </div>
  `,
  styles: []
})
export class DashboardPage implements OnInit {
  private dashboardApi = inject(DashboardApiService);

  presentations = signal<PresentationResponse[]>([]);
  isLoading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.fetchPresentations();
  }

  async fetchPresentations() {
    try {
      this.isLoading.set(true);
      this.error.set(null);
      const data = await this.dashboardApi.getPresentations();

      // Sort by updated_at desc
      data.sort((a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      );

      this.presentations.set(data);
    } catch (err) {
      this.error.set('Failed to load presentations');
      this.presentations.set([]);
    } finally {
      this.isLoading.set(false);
    }
  }

  removePresentation(id: string) {
    this.presentations.update(prev => prev.filter(p => p.id !== id));
  }
}
