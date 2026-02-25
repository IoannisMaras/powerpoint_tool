import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-prompt-input',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="prompt-wrapper">
      <div class="prompt-container">
        <textarea
          [value]="value"
          (input)="onInput($event)"
          placeholder="Tell us about your presentation"
          rows="5"
          class="prompt-textarea"
          data-testid="prompt-input"
        ></textarea>
      </div>
      <p class="prompt-hint" [class.visible]="showHint">
        Provide specific details about your presentation needs (e.g., topic, style, key points) for more accurate results
      </p>
    </div>
  `,
    styles: [`
    .prompt-wrapper {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .prompt-container {
      position: relative;
    }
    .prompt-textarea {
      width: 100%;
      padding: 16px 20px;
      border: 2px solid #5146E5;
      border-radius: 8px;
      font-weight: 500;
      font-size: 16px;
      min-height: 150px;
      max-height: 300px;
      resize: vertical;
      overflow-y: auto;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
      font-family: inherit;
    }
    .prompt-textarea:focus {
      border-color: #5146E5;
      box-shadow: 0 0 0 2px rgba(81, 70, 229, 0.2);
    }
    .prompt-textarea::placeholder {
      color: #9ca3af;
    }
    .prompt-hint {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
      opacity: 0;
      transition: opacity 0.2s;
      margin: 0;
    }
    .prompt-hint.visible {
      opacity: 1;
    }
  `]
})
export class PromptInputComponent {
    @Input() value = '';
    @Output() valueChange = new EventEmitter<string>();

    showHint = false;

    onInput(event: Event) {
        const val = (event.target as HTMLTextAreaElement).value;
        this.showHint = val.length > 0;
        this.valueChange.emit(val);
    }
}
