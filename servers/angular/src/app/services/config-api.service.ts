import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { LLMConfig } from '../models/presentation.model';

@Injectable({
    providedIn: 'root',
})
export class ConfigApiService {
    private readonly jsonHeaders = new HttpHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
    });

    constructor(private http: HttpClient) { }

    async getCanChangeKeys(): Promise<{ canChange: boolean }> {
        try {
            return await firstValueFrom(this.http.get<{ canChange: boolean }>('/api/can-change-keys'));
        } catch {
            return { canChange: true }; // Default to true if endpoint fails
        }
    }

    async getUserConfig(): Promise<LLMConfig> {
        try {
            return await firstValueFrom(this.http.get<LLMConfig>('/api/user-config'));
        } catch {
            return {};
        }
    }

    async saveUserConfig(config: LLMConfig): Promise<LLMConfig> {
        return await firstValueFrom(
            this.http.post<LLMConfig>('/api/user-config', config, { headers: this.jsonHeaders })
        );
    }

    async readFile(filePath: string): Promise<{ content: string }> {
        return await firstValueFrom(
            this.http.post<{ content: string }>('/api/read-file', { filePath }, { headers: this.jsonHeaders })
        );
    }

    async checkOllamaModel(model: string): Promise<boolean> {
        try {
            const models = await firstValueFrom(this.http.get<any[]>('/api/v1/ppt/ollama/models/available'));
            return models.map((m: any) => m.name).includes(model);
        } catch {
            return false;
        }
    }
}
