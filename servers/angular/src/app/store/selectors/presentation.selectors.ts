import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PresentationGenerationState, PptGenUploadState, UserConfigState } from '../../models/presentation.model';

// Feature selectors
export const selectPresentationState = createFeatureSelector<PresentationGenerationState>('presentationGeneration');
export const selectUploadState = createFeatureSelector<PptGenUploadState>('pptGenUpload');
export const selectUserConfigState = createFeatureSelector<UserConfigState>('userConfig');

// Presentation selectors
export const selectPresentationId = createSelector(selectPresentationState, (state) => state.presentation_id);
export const selectIsLoading = createSelector(selectPresentationState, (state) => state.isLoading);
export const selectIsStreaming = createSelector(selectPresentationState, (state) => state.isStreaming);
export const selectOutlines = createSelector(selectPresentationState, (state) => state.outlines);
export const selectError = createSelector(selectPresentationState, (state) => state.error);
export const selectPresentationData = createSelector(selectPresentationState, (state) => state.presentationData);
export const selectIsSlidesRendered = createSelector(selectPresentationState, (state) => state.isSlidesRendered);
export const selectIsLayoutLoading = createSelector(selectPresentationState, (state) => state.isLayoutLoading);

// Upload selectors
export const selectUploadConfig = createSelector(selectUploadState, (state) => state.config);
export const selectUploadFiles = createSelector(selectUploadState, (state) => state.files);

// User config selectors
export const selectCanChangeKeys = createSelector(selectUserConfigState, (state) => state.can_change_keys);
export const selectLLMConfig = createSelector(selectUserConfigState, (state) => state.llm_config);
