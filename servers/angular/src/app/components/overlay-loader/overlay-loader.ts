import { Component, Input, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-overlay-loader',
    standalone: true,
    imports: [CommonModule],
    template: `
    @if (show) {
      <div class="overlay">
        <div class="loader-card">
          <div class="loader-logo">
            <img src="/Logo.png" alt="PresentOn" class="logo-img" />
            <div class="logo-bar"></div>
          </div>
          <div class="loader-text">
            <h3>{{ text }}</h3>
            @if (extra_info) {
              <p class="extra-info">{{ extra_info }}</p>
            }
          </div>
          @if (showProgress) {
            <div class="progress-container">
              <div class="progress-bar">
                <div class="progress-fill" [style.width.%]="progress"></div>
              </div>
              <span class="progress-text">{{ progress | number:'1.0-0' }}%</span>
            </div>
          }
          <div class="dots">
            <div class="dot dot-1"></div>
            <div class="dot dot-2"></div>
            <div class="dot dot-3"></div>
          </div>
        </div>
      </div>
    }
  `,
    styles: [`
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
    }
    .loader-card {
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(8px);
      border-radius: 16px;
      box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
      border: 1px solid rgba(255,255,255,0.2);
      padding: 32px;
      text-align: center;
      max-width: 400px;
      width: 100%;
    }
    .loader-logo {
      margin-bottom: 24px;
    }
    .logo-img {
      height: 48px;
      margin: 0 auto 16px;
      opacity: 0.9;
    }
    .logo-bar {
      width: 64px;
      height: 4px;
      background: linear-gradient(to right, #3B82F6, #9333EA);
      margin: 0 auto;
      border-radius: 99px;
    }
    .loader-text h3 {
      font-size: 18px;
      font-weight: 600;
      color: #1f2937;
      margin: 0 0 8px;
    }
    .extra-info {
      font-size: 14px;
      color: #6b7280;
      margin: 0;
    }
    .progress-container {
      margin-top: 20px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .progress-bar {
      flex: 1;
      height: 6px;
      background: #e5e7eb;
      border-radius: 99px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      background: linear-gradient(to right, #3B82F6, #9333EA);
      border-radius: 99px;
      transition: width 0.5s ease;
    }
    .progress-text {
      font-size: 12px;
      color: #6b7280;
      min-width: 36px;
    }
    .dots {
      display: flex;
      gap: 4px;
      justify-content: center;
      margin-top: 24px;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      animation: pulse 1.5s ease-in-out infinite;
    }
    .dot-1 { background: #3B82F6; }
    .dot-2 { background: #9333EA; animation-delay: 0.2s; }
    .dot-3 { background: #3B82F6; animation-delay: 0.4s; }
    @keyframes pulse {
      0%, 100% { opacity: 0.4; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1); }
    }
  `]
})
export class OverlayLoaderComponent implements OnInit, OnDestroy, OnChanges {
    @Input() show = false;
    @Input() text = '';
    @Input() showProgress = false;
    @Input() duration = 4;
    @Input() extra_info = '';

    progress = 0;
    private intervalId: ReturnType<typeof setInterval> | null = null;

    ngOnInit() {
        if (this.show && this.showProgress) {
            this.startProgress();
        }
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['show']) {
            if (this.show && this.showProgress) {
                this.progress = 0;
                this.startProgress();
            } else {
                this.stopProgress();
            }
        }
    }

    ngOnDestroy() {
        this.stopProgress();
    }

    private startProgress() {
        this.stopProgress();
        const totalMs = (this.duration || 4) * 1000;
        const interval = 100;
        const increment = (100 / totalMs) * interval;

        this.intervalId = setInterval(() => {
            this.progress = Math.min(this.progress + increment, 95);
        }, interval);
    }

    private stopProgress() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}
