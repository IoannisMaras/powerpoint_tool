import { createAction, props } from '@ngrx/store';
import { PresentationData } from '../../models/presentation.model';
import { PresentationConfig } from '../../models/upload.model';

// Presentation Generation Actions
export const setStreaming = createAction('[Presentation] Set Streaming', props<{ isStreaming: boolean }>());
export const setLoading = createAction('[Presentation] Set Loading', props<{ isLoading: boolean }>());
export const setLayoutLoading = createAction('[Presentation] Set Layout Loading', props<{ isLayoutLoading: boolean }>());
export const setPresentationId = createAction('[Presentation] Set Presentation Id', props<{ id: string }>());
export const setSlidesRendered = createAction('[Presentation] Set Slides Rendered', props<{ isSlidesRendered: boolean }>());
export const setError = createAction('[Presentation] Set Error', props<{ error: string }>());
export const clearPresentationData = createAction('[Presentation] Clear Presentation Data');
export const clearOutlines = createAction('[Presentation] Clear Outlines');
export const setOutlines = createAction('[Presentation] Set Outlines', props<{ outlines: { content: string }[] }>());
export const setPresentationData = createAction('[Presentation] Set Presentation Data', props<{ data: PresentationData }>());
export const deleteSlideOutline = createAction('[Presentation] Delete Slide Outline', props<{ index: number }>());

// Slide Operations
export const addSlide = createAction('[Presentation] Add Slide', props<{ slide: any; index: number }>());
export const deletePresentationSlide = createAction('[Presentation] Delete Slide', props<{ index: number }>());
export const updateSlide = createAction('[Presentation] Update Slide', props<{ index: number; slide: any }>());
export const updateSlideContent = createAction('[Presentation] Update Slide Content', props<{ slideIndex: number; dataPath: string; content: string }>());
export const addNewSlide = createAction('[Presentation] Add New Slide', props<{ slideData: any; index: number }>());
export const updateSlideImage = createAction('[Presentation] Update Slide Image', props<{ slideIndex: number; dataPath: string; imageUrl: string; prompt?: string }>());
export const updateImageProperties = createAction('[Presentation] Update Image Properties', props<{ slideIndex: number; itemIndex: number; properties: any }>());
export const updateSlideIcon = createAction('[Presentation] Update Slide Icon', props<{ slideIndex: number; dataPath: string; iconUrl: string; query?: string }>());

// Upload State Actions
export const setPptGenUploadState = createAction('[Upload] Set Upload State', props<{ config: PresentationConfig; files: any }>());

// User Config Actions
export const setLLMConfig = createAction('[UserConfig] Set LLM Config', props<{ config: any }>());
export const setCanChangeKeys = createAction('[UserConfig] Set Can Change Keys', props<{ canChange: boolean }>());
