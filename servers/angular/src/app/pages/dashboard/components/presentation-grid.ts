import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { DashboardApiService, PresentationResponse } from '../../../services/dashboard-api.service';
import { PresentationCardComponent } from './presentation-card';
import { Router } from '@angular/router';

@Component({
    selector: 'app-presentation-grid',
    standalone: true,
    imports: [CommonModule, LucideAngularModule, PresentationCardComponent],
    template: `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Create New Card -->
      <div
        (click)="onCreateNew()"
        class="flex flex-col gap-4 min-h-[200px] cursor-pointer group border border-gray-300 hover:border-indigo-400 bg-white/70 hover:bg-white/80 rounded-xl items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
      >
        <div class="rounded-full bg-gray-100 group-hover:bg-indigo-50 p-4 transition-all duration-300">
          <lucide-icon name="plus" class="w-8 h-8 text-gray-400 group-hover:text-indigo-600 transition-all duration-300"></lucide-icon>
        </div>
        <div class="text-center">
          <h3 class="font-semibold text-gray-700 group-hover:text-gray-900 mb-1">
            Create New Presentation
          </h3>
          <p class="text-sm text-gray-500 px-4">
            Start from scratch and bring your ideas to life
          </p>
        </div>
      </div>

      <!-- Loading State -->
      <ng-container *ngIf="isLoading">
        <div *ngFor="let i of [1,2,3]" class="flex flex-col gap-4 min-h-[200px] bg-white/70 rounded-xl p-4 animate-pulse border border-gray-200">
          <div class="w-full h-32 bg-gray-200 rounded-lg"></div>
          <div class="space-y-3">
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </ng-container>

      <!-- Presentations -->
      <ng-container *ngIf="!isLoading">
        <app-presentation-card
          *ngFor="let p of presentations"
          [presentation]="p"
          (onDeleted)="onPresentationDeleted.emit($event)"
        ></app-presentation-card>
      </ng-container>
    </div>

    <!-- Error State -->
    <div *ngIf="error && !isLoading && presentations.length === 0" class="mt-8 text-center p-12 bg-white rounded-xl border border-red-100">
       <p class="text-red-500 mb-4">{{ error }}</p>
       <button (click)="onRetry()" class="text-indigo-600 hover:underline">Try again</button>
    </div>
  `
})
export class PresentationGridComponent {
    @Input() presentations: PresentationResponse[] = [];
    @Input() isLoading = false;
    @Input() error: string | null = null;

    @Output() onPresentationDeleted = new EventEmitter<string>();

    constructor(private router: Router) { }

    onCreateNew() {
        this.router.navigate(['/upload']);
    }

    onRetry() {
        window.location.reload();
    }
}
