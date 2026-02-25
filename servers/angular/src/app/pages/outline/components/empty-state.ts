import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { Router } from '@angular/router';

@Component({
    selector: 'app-empty-state',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="max-w-[800px] h-[calc(100vh-72px)] flex justify-center items-center mx-auto px-4 sm:px-6 pb-6 font-instrument_sans">
      <div class="text-center space-y-8">
        <!-- Icon -->
        <div class="flex justify-center">
          <div class="relative">
            <div class="w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center">
              <lucide-icon name="file-text" class="w-12 h-12 text-indigo-600"></lucide-icon>
            </div>
            <div class="absolute -top-2 -right-2 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <lucide-icon name="plus" class="w-4 h-4 text-red-600"></lucide-icon>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="space-y-4">
          <h1 class="text-3xl sm:text-4xl font-bold text-gray-900">
            No Presentation Found
          </h1>
          <p class="text-lg text-gray-600 max-w-md mx-auto leading-relaxed">
            It looks like the presentation you are looking for is not found.
            Let's create a brand new presentation!
          </p>
        </div>

        <!-- Action Button -->
        <div class="pt-4">
          <button
            (click)="onCreateNew()"
            class="group bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center mx-auto"
          >
            <lucide-icon name="plus" class="w-5 h-5 mr-2"></lucide-icon>
            Create New Presentation
            <lucide-icon name="arrow-right" class="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200"></lucide-icon>
          </button>
        </div>
      </div>
    </div>
  `,
    styles: []
})
export class EmptyStateComponent {
    constructor(private router: Router) { }

    onCreateNew() {
        this.router.navigate(['/upload']);
    }
}
