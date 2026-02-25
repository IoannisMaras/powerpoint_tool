import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { ConfigApiService } from './config-api.service';
import * as PresentationActions from '../store/actions/presentation.actions';
import { LLMConfig } from '../models/presentation.model';

@Injectable({
    providedIn: 'root',
})
export class AppInitializerService {
    private store = inject(Store);
    private configApi = inject(ConfigApiService);

    async initialize(): Promise<void> {
        try {
            const [canChangeKeys, userConfig] = await Promise.all([
                this.configApi.getCanChangeKeys(),
                this.configApi.getUserConfig(),
            ]);

            this.store.dispatch(PresentationActions.setCanChangeKeys({ canChange: canChangeKeys.canChange }));
            this.store.dispatch(PresentationActions.setLLMConfig({ config: userConfig }));

            if (userConfig.LLM === 'ollama' && userConfig.OLLAMA_MODEL) {
                const isPulled = await this.configApi.checkOllamaModel(userConfig.OLLAMA_MODEL);
                if (!isPulled) {
                    console.warn(`Ollama model ${userConfig.OLLAMA_MODEL} not found. Some features might not work.`);
                }
            }
        } catch (error) {
            console.error('App initialization failed:', error);
        }
    }
}

export function initializeApp(appInitializer: AppInitializerService) {
    return () => appInitializer.initialize();
}
