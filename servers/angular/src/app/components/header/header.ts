import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCanChangeKeys } from '../../store/selectors/presentation.selectors';
import { LucideAngularModule, LayoutDashboard, Settings, Upload, Layout, FilePlus2, ArrowLeft } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <div class="header-bar">
      <div class="header-wrapper">
        <div class="header-content">
          <div class="header-left">
            <a routerLink="/dashboard">
              <img src="/logo-white.png" alt="Presentation logo" class="header-logo" />
            </a>
          </div>
          <div class="header-right">
            <a routerLink="/dashboard" class="header-nav-link">
              <i-lucide [img]="LayoutDashboard" [size]="20"></i-lucide>
              <span>Dashboard</span>
            </a>
            <a routerLink="/custom-template" class="header-nav-link">
              <i-lucide [img]="FilePlus2" [size]="20"></i-lucide>
              <span>Create Template</span>
            </a>
            <a routerLink="/template-preview" class="header-nav-link">
              <i-lucide [img]="Layout" [size]="20"></i-lucide>
              <span>Templates</span>
            </a>
            @if (canChangeKeys$ | async) {
              <a routerLink="/settings" class="header-nav-link">
                <i-lucide [img]="Settings" [size]="20"></i-lucide>
                <span>Settings</span>
              </a>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header-bar {
      background-color: #5146E5;
      width: 100%;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 50;
    }
    .header-wrapper {
      max-width: 1440px;
      width: 95%;
      margin: 0 auto;
    }
    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 4px 0;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .header-logo {
      height: 64px;
    }
    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .header-nav-link {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      transition: background-color 0.2s;
      font-size: 14px;
      font-weight: 500;
    }
    .header-nav-link:hover {
      background-color: rgba(255,255,255,0.15);
    }
  `]
})
export class HeaderComponent {
  private store = inject(Store);
  public canChangeKeys$ = this.store.select(selectCanChangeKeys);

  readonly LayoutDashboard = LayoutDashboard;
  readonly Settings = Settings;
  readonly Upload = Upload;
  readonly Layout = Layout;
  readonly FilePlus2 = FilePlus2;
  readonly ArrowLeft = ArrowLeft;
}
